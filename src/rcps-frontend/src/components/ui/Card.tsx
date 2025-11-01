import { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return <div className="card">{children}</div>;
}
export function CardHeader({ children }: { children: ReactNode }) {
  return <div className="card-header">{children}</div>;
}
export function CardBody({ children }: { children: ReactNode }) {
  return <div className="card-body">{children}</div>;
}
