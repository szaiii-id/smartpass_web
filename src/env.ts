import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	API_BASE_URL: {
		public: false,
		static: false,
		// Local default keeps `npm run dev` zero-config; production sets the
		// real API origin in its environment.
		schema: (value) => value ?? 'http://127.0.0.1:8000'
	}
});
