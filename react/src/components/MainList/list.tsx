import { ItemListLeft, SpanWidth } from "./style";

const Row = ({ children }: { children: any }) => {
  return <ItemListLeft>{children}</ItemListLeft>;

}

Row.Span = ({ children }: { children: any }) => {
  return <SpanWidth>{children}</SpanWidth>;
};

export default Row;


