import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
export function NotFoundPage() {
  return <Layout header={<Header />}><h2>Page introuvable</h2><Link to="/feed">Revenir au fil</Link></Layout>;
}
