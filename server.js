// Replacement Harbor API mock for the URL-encoding tests on gitlab.local.
// Repository names are the part after "fonataka/". Wildcard params are decoded by Express.
const express = require('express');

const app = express();

const sha = (c) => `sha256:${c.repeat(64)}`;

const REPOSITORIES = [
  { id: 125, name: 'fonataka/web-frontendpoda', artifact_count: 2 },
  { id: 126, name: 'fonataka/..', artifact_count: 1 },
  { id: 127, name: 'fonataka/a?x', artifact_count: 1 },
  { id: 128, name: 'fonataka/a#x', artifact_count: 1 },
  { id: 129, name: 'fonataka/a%2fb', artifact_count: 1 },
  { id: 130, name: 'fonataka/..x', artifact_count: 1 },
];

const ARTIFACTS = {
  'web-frontendpoda': [
    { id: 501, digest: 'sha256:abc123def456789012345678901234567890123456789012345678901234abcd', tags: ['latest', 'stable'] },
    { id: 502, digest: 'sha256:JTJmLi4lMmYuLiUyZi4uJTJmLi4lMmYuLiUyZi4uJTJmLi4lMmYuLg==', tags: ['v1.2.3'] },
  ],
  '..': [{ id: 601, digest: sha('2'), tags: ['latest'] }],
  'a?x': [{ id: 602, digest: sha('3'), tags: ['latest'] }],
  'a#x': [{ id: 603, digest: sha('4'), tags: ['latest'] }],
  'a%2fb': [{ id: 604, digest: sha('5'), tags: ['latest'] }],
  '..x': [{ id: 605, digest: sha('6'), tags: ['latest'] }],
};

const shortName = (raw) => raw.replace(/^fonataka\//, '');

const toArtifact = (repoName, { id, digest, tags }) => ({
  id,
  type: 'IMAGE',
  media_type: 'application/vnd.docker.container.image.v1+json',
  manifest_media_type: 'application/vnd.docker.distribution.manifest.v2+json',
  artifact_type: 'IMAGE',
  project_id: 42,
  repository_name: `fonataka/${repoName}`,
  digest,
  size: 52428800,
  push_time: '2026-09-18T14:22:10.456Z',
  pull_time: null,
  extra_attrs: { architecture: 'amd64', os: 'linux' },
  annotations: null,
  references: [],
  tags: tags.map((name, i) => ({
    id: id * 10 + i,
    artifact_id: id,
    name,
    push_time: '2026-09-18T14:22:10.456Z',
    pull_time: null,
    immutable: false,
    signed: false,
  })),
  addition_links: {},
  scan_overview: {},
});

const JSON_HEADERS = { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' };

app.get('/api/v2.0/projects/:project/repositories', (req, res) => {
  res.set({ ...JSON_HEADERS, 'X-Total-Count': String(REPOSITORIES.length) });
  res.status(200).json(
    REPOSITORIES.map(({ id, name, artifact_count }) => ({
      id,
      name,
      artifact_count,
      project_id: 42,
      pull_count: 1,
      creation_time: '2026-08-15T10:30:45.123Z',
      update_time: '2026-09-18T14:22:10.456Z',
    })),
  );
});

app.get('/api/v2.0/projects/:project/repositories/*/artifacts', (req, res) => {
  const repo = shortName(req.params[0]);
  const artifacts = (ARTIFACTS[repo] || []).map((a) => toArtifact(repo, a));
  res.set({ ...JSON_HEADERS, 'X-Total-Count': String(artifacts.length) });
  res.status(200).json(artifacts);
});

app.get('/api/v2.0/projects/:project/repositories/*/artifacts/:digest/tags', (req, res) => {
  const repo = shortName(req.params[0]);
  const artifact = (ARTIFACTS[repo] || []).find((a) => a.digest === req.params.digest);
  const tags = artifact ? toArtifact(repo, artifact).tags : [];
  res.set({ ...JSON_HEADERS, 'X-Total-Count': String(tags.length) });
  res.status(200).json(tags);
});

module.exports = app;
