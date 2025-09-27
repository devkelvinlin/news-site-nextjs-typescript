import { ReactNode } from "react";

type NewsLayoutProps = { children: ReactNode; modal: ReactNode };

export default function NewsDetailLayout({ children, modal }: NewsLayoutProps) {
  return (
    <>
      {modal}
      {children}
    </>
  );
}
