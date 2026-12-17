# Una Página de Internet

Cloudflare Pages builds main with `npm run build` and serves only `dist/`.
The build uses Node 18+ and no third-party packages. Run it from the repository root.

The deployable edition lives in `website/sobre-inteligencia-artificial/2026-12-15/`.
Edit that HTML, CSS, JavaScript and media to update this edition. The 3D bundles
are already compiled. The build publishes all dated editions and generates the
current route from the edition selected in build.mjs. Keep prior editions when
adding a new one. The homepage redirect is in website/_redirects.

For a local check run `npm start` and open
http://127.0.0.1:3000/sobre-inteligencia-artificial.html
(Python 3 required). Pages handles extensionless URLs and redirects in production.

The previous React Static project is inactive. Its npm manifests are preserved
under legacy-react/ and the original checkout is available at e90217d.
