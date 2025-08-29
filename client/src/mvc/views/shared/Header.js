import headerTpl from '@/templates/header.html?raw';
// import '@/assets/styles/layout/_header.scss';
import { interpolate } from "./_interpolate";

export function Header(vars = {}) {
  return interpolate(headerTpl, vars); // optional tiny templating
}