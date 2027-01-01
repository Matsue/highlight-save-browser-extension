// cheerio-select 2 and css-select 5 still import the type guards removed in domutils 4.
module.exports = { ...require('domutils-core'), ...require('domhandler') };
