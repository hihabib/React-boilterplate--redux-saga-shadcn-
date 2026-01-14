function mapEnv() {
    const keys = Object.keys(import.meta.env).filter(key => key.startsWith("VITE_"));
    const env: Record<string, string> = {};
    for (const key of keys) {
        env[key.split("VITE_")[1]] = import.meta.env[key];
    }
    return env;
}

export const {
    API_BASE_URL,
} = mapEnv();
