import {
  type RouteConfig,
  route,
  index,
  layout,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  layout("routes/app.tsx", [
    route("app", "routes/app.dashboard.tsx"),
    route("app/quiz", "routes/app.quiz.tsx"),
    route("app/chat", "routes/app.chat.tsx"),
  ]),
  route("api/chat", "routes/api.chat.tsx"),
  route("api/explain", "routes/api.explain.tsx"),
] satisfies RouteConfig;
