export interface ConfigEnv {
  port: number;
}

export const config = () => ({
  port: Number(process.env.PORT) || 3000,
});
