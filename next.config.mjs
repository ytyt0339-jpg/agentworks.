import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 부모 폴더의 stray package-lock.json 때문에 Turbopack이 워크스페이스 루트를
  // 한글 경로(빅데이터 마케팅랩)로 잘못 추론 → 청크 이름 슬라이싱 시 패닉이 발생한다.
  // 루트를 ASCII 프로젝트 디렉터리로 고정해 회피한다.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
