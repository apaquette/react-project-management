# React Project Manager

A client-side project management application built with React. Create projects, organize tasks, and track project due dates through a simple interface.

## Features

- **Project Management:** Create projects with a title, description, and due date.
- **Project Navigation:** Browse and switch between projects using the sidebar.
- **Task Management:** Add and remove tasks associated with individual projects.
- **Input Validation:** Validate project and task inputs with modal dialogs.
- **Reusable Components:** Build the interface using reusable React components.
- **Responsive Styling:** Style the application using Tailwind CSS.

## Technology Stack

- **React 19** – Component-based UI and state management.
- **JavaScript** – Application logic and event handling.
- **Vite** – Development server and production build tooling.
- **Tailwind CSS** – Utility-first styling.
- **Caddy** – Serves the production static build and handles client-side route fallback.
- **Podman / OCI** – Builds and tests the production container locally and in Jenkins.

## Local Development

### Prerequisites

- Node.js 22
- npm

Install dependencies from the lockfile:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Vite prints the local URL when the server starts.

Generate a production build:

```bash
npm run build
```

The generated application is written to `dist/`. Preview that build locally with:

```bash
npm run preview
```

### Test the production container on the desktop

This tests the same Dockerfile and Caddy configuration that Jenkins uses. It builds and runs a rootless Podman container on the development desktop; it does not publish an image or change the homelab.

```bash
podman build -t localhost/react-project-management:local .

podman run \
  --detach \
  --name react-project-management-local \
  --publish 127.0.0.1:18080:8080 \
  localhost/react-project-management:local
```

Verify both the homepage and the SPA fallback:

```bash
curl --fail --head http://127.0.0.1:18080/
curl --fail --head http://127.0.0.1:18080/__deployment_route_check
```

Both commands should return an HTTP success status. Remove the local test container when finished:

```bash
podman rm --force react-project-management-local
```

## Automated Homelab Deployment

The production workflow is intentionally separate from desktop development:

1. Develop and test the application on the desktop.
2. Commit and push changes to `main` on GitHub.
3. Jenkins on the homelab polls `main`, checks out the commit, and builds the image with rootless Podman.
4. Jenkins pushes the image to GitHub Container Registry (GHCR) and captures its immutable SHA-256 digest.
5. Jenkins stages a deployment manifest and invokes the homelab's restricted `deploy-container-service` command.
6. The homelab pulls the digest-pinned image with rootful Podman, runs it through systemd Quadlet, and exposes it through host-level Caddy.
7. Jenkins checks the HTTPS endpoint and an SPA fallback path. A failed post-deployment smoke test triggers rollback; a failed first deployment is undeployed.

The intended application URL is:

`https://project-manager.apps.alexpaquette.dev`

### Jenkins job configuration

Create a regular Pipeline job on the homelab Jenkins instance with these settings:

| Setting | Value |
|---|---|
| Definition | Pipeline script from SCM |
| SCM | Git |
| Repository URL | `https://github.com/apaquette/react-project-management.git` |
| Branch specifier | `*/main` |
| Script path | `Jenkinsfile` |

Keep this job restricted to the trusted `main` branch. Do not run unreviewed pull-request code with production deployment credentials: the deployment helper grants the Jenkins account authority over the homelab's managed applications.

The Jenkins instance needs the Pipeline, Git, and Credentials Binding plugins. Configure a Jenkins username/password credential with ID `ghcr-publish`; use the GitHub username and a token with permission to publish packages to GHCR. The Jenkinsfile polls the configured branch every five minutes, so no public webhook endpoint is required.

The Jenkins push credential is not automatically available to the homelab's rootful Podman runtime. If the GHCR package is private, the homelab needs a separate read-only registry credential for image pulls. Public packages do not require that host-side pull credential.

The homelab deployment platform must already be activated before the Deploy stage can succeed. In particular, the `deploy-container-service` command, staging directory, rootful Podman runtime, Quadlet generator, and host Caddy import are homelab responsibilities; this repository does not configure them.

## Implementation Notes

The production image uses a multi-stage build. Node.js and npm are present only in the build stage; the runtime image contains Caddy and the generated static files. The container listens on port `8080`, runs as non-root UID/GID `10001`, and stores no persistent application data.

The Jenkins pipeline uses the fixed application ID `project-manager`, host port `20002`, and container port `8080`. The homelab reserves host ports `20000-29999` for managed applications and rejects a deployment if the selected port is already assigned. Change `HOST_PORT` in `Jenkinsfile` only after confirming another port is free in that range.

The Docker build runs `npm run build`. It deliberately does not run the repository's `npm run lint` script because the repository does not currently contain an ESLint configuration. Linting should be added to the image build only after that separate configuration issue is resolved.

Application state is currently held in memory and is not persisted between browser sessions. The deployment manifest therefore disables the optional persistent `/data` mount.

The project was developed as a practical learning exercise while working through **React - The Complete Guide**.

## License

No open-source license is currently provided. The code and included assets remain subject to their respective copyright terms.
