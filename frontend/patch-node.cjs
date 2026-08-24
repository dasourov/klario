const util = require("node:util");
if (util.styleText) {
  const orig = util.styleText;
  util.styleText = function (format, text, options) {
    if (Array.isArray(format)) {
      return format.reduce((t, f) => {
        try {
          return orig(f, t, options);
        } catch (e) {
          return t;
        }
      }, text);
    }
    try {
      return orig(format, text, options);
    } catch (e) {
      return text;
    }
  };
}
