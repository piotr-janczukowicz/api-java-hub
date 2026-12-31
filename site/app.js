"use strict";

const GROUP = "io.github.piotr-janczukowicz";
const REPOSITORY = "https://github.com/piotr-janczukowicz/";
const FALLBACK_VERSION = "LATEST_VERSION";

const LIBRARIES = {
  "github/sdk": {
    name: "github-sdk",
    summary: "Immutable objects with methods over the REST client, which stays within reach for anything the SDK does not cover.",
    guide: ["What it covers", "docs/guide/coverage.md"],
    example: `try (GitHubClient client = GitHubClients.create(
        AuthenticationProviders.bearer(System.getenv("GITHUB_TOKEN")), "my-app/1.0")) {
    GitHubSdk sdk = GitHubSdk.of(client);

    Repository repository = sdk.repository("octocat", "Hello-World");
    Issue issue = repository.createIssue("Found a bug");
    issue.comment("Looking into it");
    issue.close();
}`,
  },
  "github/rest": {
    name: "github-rest-client",
    summary: "A typed client generated from GitHub's own OpenAPI descriptions, with pagination and rate limits handled.",
    guide: ["Guide", "docs/guide/README.md"],
    example: `try (GitHubClient client = GitHubClients.create(
        AuthenticationProviders.bearer(System.getenv("GITHUB_TOKEN")), "my-app/1.0")) {
    GitHub github = new GitHub(GitHubCaller.of(client));

    GitHubIssueApi issues = github.issues().issue();
    for (GitHubIssue issue : issues.listForRepo("octocat", "Hello-World").all()) {
        System.out.println(issue.number() + " " + issue.title());
    }
}`,
  },
  "github/graphql": {
    name: "github-graphql-client",
    summary: "A query is a lambda over generated selectors, and it fetches exactly the fields the lambda reads.",
    example: `record Info(String name, int stars, String owner) {}

try (GitHubClient client = GitHubClients.create(
        AuthenticationProviders.bearer(System.getenv("GITHUB_TOKEN")), "my-app/1.0")) {
    GitHubGraphQL graphql = GitHubGraphQL.of(client);

    Info info = graphql.query(query -> query.repository("Hello-World", "octocat", repository ->
            new Info(repository.name(), repository.stargazerCount(), repository.owner(owner -> owner.login()))));
}`,
  },
  "github/webhook": {
    name: "github-webhook",
    summary: "A record for every documented event, a decoder, and a receiver that verifies the signature.",
    guide: ["Guide", "docs/guide/webhooks.md"],
    example: `GitHubWebhookReceiver receiver = GitHubWebhookReceiver.of(secret);

GitHubWebhookEvent event = receiver.receive(request::header, request.readBody());

switch (event) {
    case GitHubWebhookIssuesOpenedEvent opened -> handle(opened.issue());
    case GitHubWebhookPushEvent push -> handle(push.commits());
    case GitHubWebhookUnknownEvent unknown -> log(unknown.eventName());
    default -> { }
}`,
  },
  "gitlab/sdk": {
    name: "gitlab-sdk",
    summary: "Immutable objects with methods over the REST client, which stays within reach for anything the SDK does not cover.",
    guide: ["What it covers", "docs/guide/coverage.md"],
    example: `try (GitLabClient client = GitLabClients.create(
        GitLabAuthenticationProviders.personalToken(System.getenv("GITLAB_TOKEN")), "my-app/1.0")) {
    GitLabSdk sdk = GitLabSdk.of(client);

    Project project = sdk.project("my-group/my-project");
    Issue issue = project.createIssue("Found a bug");
    issue.comment("Looking into it");
    issue.close();
}`,
  },
  "gitlab/rest": {
    name: "gitlab-rest-client",
    summary: "A typed client with pagination and rate limits handled, and an optional check of the tier a call needs.",
    guide: ["Guide", "docs/guide/README.md"],
    example: `try (GitLabClient client = GitLabClients.create(
        GitLabAuthenticationProviders.personalToken(System.getenv("GITLAB_TOKEN")), "my-app/1.0")) {
    GitLab gitLab = GitLab.of(client);

    for (GitLabIssue issue : gitLab.issues().project().list("my-group/my-project").all()) {
        System.out.println(issue.iid() + " " + issue.title());
    }
}`,
  },
  "gitlab/graphql": {
    name: "gitlab-graphql-client",
    summary: "A query is a lambda over generated selectors, and it fetches exactly the fields the lambda reads.",
    example: `record Info(String name, int stars, String owner) {}

try (GitLabClient client = GitLabClients.create(
        GitLabAuthenticationProviders.personalToken(System.getenv("GITLAB_TOKEN")), "my-app/1.0")) {
    GitLabGraphQL graphql = GitLabGraphQL.of(client);

    Info info = graphql.query(query -> query.project("gitlab-org/gitlab", project ->
            new Info(project.name(), project.starCount(), project.namespace(namespace -> namespace.fullPath()))));
}`,
  },
  "gitlab/webhook": {
    name: "gitlab-webhook",
    summary: "A record for every documented project and group event, a decoder, and a receiver that checks the signature or the secret token.",
    guide: ["Guide", "docs/guide/webhooks.md"],
    example: `GitLabWebhookReceiver receiver = GitLabWebhookReceiver.ofSigningToken(signingToken);

GitLabWebhookEvent event = receiver.receive(request::header, request.readBody());

switch (event) {
    case GitLabWebhookNoteMergeRequestEvent note -> handle(note.mergeRequest());
    case GitLabWebhookPushEvent push -> handle(push.commits());
    case GitLabWebhookUnknownEvent unknown -> log(unknown.eventName());
    default -> { }
}`,
  },
  "bitbucket/sdk": {
    name: "bitbucket-cloud-sdk",
    summary: "Immutable objects with methods over the REST client, which stays within reach for anything the SDK does not cover.",
    guide: ["What it covers", "docs/guide/coverage.md"],
    example: `try (BitbucketClient client = BitbucketClients.create(
        BitbucketAuthenticationProviders.accessToken(System.getenv("BITBUCKET_TOKEN")), "my-app/1.0")) {
    BitbucketSdk sdk = BitbucketSdk.of(client);

    Repository repository = sdk.repository("my-workspace", "my-repo");
    PullRequest pullRequest = repository.newPullRequest("Add login", "feature/login").send();
    pullRequest.comment("Ready for review");
    pullRequest.merge();
}`,
  },
  "bitbucket/rest": {
    name: "bitbucket-cloud-rest-client",
    summary: "A typed client for the Bitbucket Cloud REST API, with pagination and rate limits handled.",
    guide: ["Guide", "docs/guide/README.md"],
    example: `try (BitbucketClient client = BitbucketClients.create(
        BitbucketAuthenticationProviders.accessToken(System.getenv("BITBUCKET_TOKEN")), "my-app/1.0")) {
    Bitbucket bitbucket = Bitbucket.of(client);

    for (BitbucketRepository repository : bitbucket.repositories().listRepositoriesInWorkspace("my-workspace").all()) {
        System.out.println(repository.fullName());
    }
}`,
  },
  "bitbucket/webhook": {
    name: "bitbucket-cloud-webhook",
    summary: "A record for every event a repository or workspace webhook can subscribe to, a decoder, and a receiver that checks the signature.",
    guide: ["Guide", "docs/guide/webhooks.md"],
    example: `BitbucketCloudWebhookReceiver receiver = BitbucketCloudWebhookReceiver.of(secret);

BitbucketCloudWebhookEvent event = receiver.receive(request::header, body);

switch (event) {
    case BitbucketCloudWebhookRepoPushEvent push -> build(push.push());
    case BitbucketCloudWebhookPullrequestCreatedEvent created -> review(created.pullrequest());
    case BitbucketCloudWebhookUnknownEvent unknown -> log(unknown.eventName());
    default -> { }
}`,
  },
};

const byId = (id) => document.getElementById(id);
const form = document.querySelector(".choices");
const versions = new Map();
let tool = "maven";

/** Resolves to the newest version on Maven Central, or to null when it cannot be read. */
function latestVersion(name) {
  if (!versions.has(name)) {
    versions.set(name, fetch(`https://img.shields.io/maven-central/v/${GROUP}/${name}.json`, { signal: AbortSignal.timeout(8000) })
      .then((response) => response.json())
      .then((badge) => /^v?(\d[\w.-]*)$/.exec(badge.value)?.[1] ?? null)
      .catch(() => null));
  }
  return versions.get(name);
}

function dependency(name, version) {
  return tool === "gradle"
    ? `implementation("${GROUP}:${name}:${version}")`
    : `<dependency>\n    <groupId>${GROUP}</groupId>\n    <artifactId>${name}</artifactId>\n    <version>${version}</version>\n</dependency>`;
}

const selected = () => LIBRARIES[`${form.elements.platform.value}/${form.elements.task.value}`];

async function showInstall() {
  const { name } = selected();
  const shownTool = tool;
  byId("install").textContent = dependency(name, FALLBACK_VERSION);
  byId("version-hint").hidden = true;
  const version = await latestVersion(name);
  if (selected().name !== name || tool !== shownTool) {
    return;
  }
  byId("install").textContent = dependency(name, version ?? FALLBACK_VERSION);
  byId("version-hint").hidden = version !== null;
}

function link(text, href) {
  const item = document.createElement("li");
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.textContent = text;
  item.append(anchor);
  return item;
}

function show() {
  const platform = form.elements.platform.value;
  for (const input of form.elements.task) {
    input.disabled = !(`${platform}/${input.value}` in LIBRARIES);
  }
  if (!selected()) {
    form.elements.task.value = "sdk";
  }
  byId("graphql-note").textContent = `${platform}/graphql` in LIBRARIES
    ? "Only the fields your code reads" : "No library for this platform";

  const { name, summary, guide, example } = selected();
  byId("library").textContent = name;
  byId("summary").textContent = summary;
  byId("example").textContent = example;
  byId("links").replaceChildren(
    link("README", REPOSITORY + name),
    ...(guide ? [link(guide[0], `${REPOSITORY}${name}/blob/main/${guide[1]}`)] : []),
    link("Javadoc", `https://javadoc.io/doc/${GROUP}/${name}`),
    link("Maven Central", `https://central.sonatype.com/artifact/${GROUP}/${name}`),
  );
  showInstall();
}

/** Selects the library that the address names, as in `#gitlab/webhook`. */
function readAddress() {
  const key = location.hash.slice(1);
  if (Object.hasOwn(LIBRARIES, key)) {
    [form.elements.platform.value, form.elements.task.value] = key.split("/");
  }
  show();
}

form.addEventListener("change", () => {
  show();
  history.replaceState(null, "", `#${form.elements.platform.value}/${form.elements.task.value}`);
});
window.addEventListener("hashchange", readAddress);

for (const button of document.querySelectorAll("[data-tool]")) {
  button.addEventListener("click", () => {
    tool = button.dataset.tool;
    document.querySelectorAll("[data-tool]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    showInstall();
  });
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(byId(button.dataset.copy).textContent);
      button.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(byId(button.dataset.copy));
      button.textContent = "Selected";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 1500);
  });
}

readAddress();
byId("picker").hidden = false;
