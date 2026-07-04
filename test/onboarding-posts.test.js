import assert from "node:assert/strict";
import test from "node:test";

import { ChannelType } from "discord.js";

import {
  buildVerificationComponents,
  buildRoleComponents,
  onboardingMarker,
  onboardingPosts,
  replaceLinkPlaceholders,
  roleCustomId,
  selfSelectRoles,
  serializedOnboardingPayload,
  verificationCustomId,
  verifiedRole,
} from "../src/onboarding-posts.js";
import { channelTopics, serverDesign } from "../src/server-design.js";

const stubConfig = {
  links: {
    app: "https://oauth.amoeba.farm",
    markets: "https://oauth.amoeba.farm/markets",
    docs: "https://oauth.amoeba.farm/terms",
    oracle: "https://oauth.amoeba.farm/terms",
    bounties: "https://oauth.amoeba.farm/terms",
    petri: "https://oauth.amoeba.farm/terms",
    risk: "https://oauth.amoeba.farm/terms",
    support: "https://oauth.amoeba.farm/account",
  },
};

function designedChannels() {
  return new Map(
    serverDesign.flatMap((category) =>
      category.channels.map((channel) => [channel.name, { category, channel }]),
    ),
  );
}

test("onboarding posts target designed text channels with topics", () => {
  const channels = designedChannels();

  for (const post of onboardingPosts) {
    const design = channels.get(post.channel);

    assert.ok(design, `missing designed channel #${post.channel}`);
    assert.equal(design.channel.type, ChannelType.GuildText, `#${post.channel} must be text`);
    assert.ok(channelTopics[post.channel], `missing topic for #${post.channel}`);
  }
});

test("onboarding post ids and role custom ids are stable and unique", () => {
  assert.equal(new Set(onboardingPosts.map((post) => post.id)).size, onboardingPosts.length);
  assert.ok(onboardingPosts.some((post) => post.id === "verify" && post.showVerifyButton));
  assert.equal(new Set(selfSelectRoles.map((role) => role.key)).size, selfSelectRoles.length);
  assert.equal(new Set(selfSelectRoles.map((role) => role.name)).size, selfSelectRoles.length);
  assert.equal(verifiedRole.name, "Verified");
  assert.equal(verificationCustomId(), "amoeba-verify");

  for (const role of selfSelectRoles) {
    assert.match(roleCustomId(role.key), /^amoeba-role:[a-z-]+$/);
  }

  for (const post of onboardingPosts) {
    assert.equal(onboardingMarker(post.id), `Amoeba onboarding:${post.id}`);
  }
});

test("onboarding copy is safe for Discord posting", () => {
  for (const post of onboardingPosts) {
    const signature = serializedOnboardingPayload(post, stubConfig);

    assert.ok(signature.length < 6000, `${post.id} exceeds practical embed payload size`);
    assert.doesNotMatch(signature, /@everyone|@here/);
    assert.doesNotMatch(signature, /\{[a-z]+\}/);
    assert.doesNotMatch(signature, /seed phrase.*post/i);
    assert.match(signature, /canonical|app\/docs\/audit logs|official/i);
  }
});

test("link placeholders resolve through configured public links", () => {
  assert.equal(replaceLinkPlaceholders("{app}", stubConfig), stubConfig.links.app);
  assert.equal(replaceLinkPlaceholders("{support}", stubConfig), stubConfig.links.support);
});

test("role picker renders every role button", () => {
  const rows = buildRoleComponents();
  const buttonIds = rows.flatMap((row) =>
    row.toJSON().components.map((component) => component.custom_id),
  );

  assert.deepEqual(buttonIds, selfSelectRoles.map((role) => roleCustomId(role.key)));
});

test("verification screen renders one verify button", () => {
  const rows = buildVerificationComponents();
  const buttonIds = rows.flatMap((row) =>
    row.toJSON().components.map((component) => component.custom_id),
  );

  assert.deepEqual(buttonIds, [verificationCustomId()]);
});
