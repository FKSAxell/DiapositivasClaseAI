<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/9aa4b95f-4f1b-4776-9b3d-7f30e09ea1c8

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy on GitHub Pages

This project is ready to deploy with GitHub Actions.

1. Create a GitHub repository and push this project to it.
2. In the repository settings, open `Pages` and set the source to `GitHub Actions`.
3. Push to the default branch (`main` or `master`). The workflow will build and publish the site automatically.

After the first deployment, GitHub will show the published URL in the `Pages` section.
