# rolldown-plugin-unenv

<!-- Link references -->

[github-actions]: https://www.github.com/jeremy-code/rolldown-plugin-unenv/actions/workflows/ci.yml
[github-actions-badge]: https://www.github.com/jeremy-code/rolldown-plugin-unenv/actions/workflows/ci.yml/badge.svg
[npm-package]: https://www.npmjs.com/package/rolldown-plugin-unenv
[license-badge]: https://img.shields.io/github/license/jeremy-code/rolldown-plugin-unenv
[npm-version-badge]: https://img.shields.io/npm/v/rolldown-plugin-unenv

[![GitHub Actions][github-actions-badge]][github-actions] [![License][license-badge]](LICENSE) [![NPM version][npm-version-badge]][npm-package]

## Quickstart

```sh
npm install --save-dev rolldown-plugin-unenv
```

```js
import { rolldown } from "rolldown";
import pluginUnenv from "rolldown-plugin-unenv";

rolldown({
  entry: "main.js",
  plugins: [pluginUnenv()],
});
```

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
