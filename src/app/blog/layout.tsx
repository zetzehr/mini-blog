export default function BlogLayout({ children, modal }: LayoutProps<"/blog">) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}