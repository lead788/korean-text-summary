'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	summarizeText: { path: "/rest/llm/text_summary", method: "POST" },
	polishText: { path: "/rest/llm/text_polish", method: "POST" },
};

/** 텍스트 요약 */
function summarizeText(input, options) {
	return request(OPS.summarizeText, input, options);
}

/** 텍스트 다듬기 */
function polishText(input, options) {
	return request(OPS.polishText, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		summarizeText: bind(summarizeText),
		polishText: bind(polishText),
	};
}

module.exports = summarizeText;
module.exports.default = summarizeText;
Object.assign(module.exports, { summarizeText, polishText, createClient, ApickError });
