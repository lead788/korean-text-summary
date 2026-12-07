export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SummarizeTextInput {
	/** 요약할 원문. 1~100,000자(공백·줄바꿈 포함). */
	text: string;
	/** `text`와 같은 뜻의 다른 이름. `text`를 보내면 쓰지 않습니다. */
	content?: string;
}
/** 텍스트 요약 */
export function summarizeText(input: SummarizeTextInput, options?: ApickOptions): Promise<ApickResponse>;

export interface PolishTextInput {
	/** 다듬을 원문. 1~100,000자(공백·줄바꿈 포함). */
	text: string;
	/** `text`와 같은 뜻의 다른 이름. `text`를 보내면 쓰지 않습니다. */
	content?: string;
}
/** 텍스트 다듬기 */
export function polishText(input: PolishTextInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	summarizeText(input: SummarizeTextInput, options?: ApickOptions): Promise<ApickResponse>;
	polishText(input: PolishTextInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof summarizeText;
export default main;
