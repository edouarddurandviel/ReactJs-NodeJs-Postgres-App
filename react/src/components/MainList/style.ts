import { radius } from "../../theme/variables";
import styled from "styled-components";

export const ItemList = styled.div`
  display: flex;
  height: 150px;
  padding: 10px;
  border: 1px solid #cbcbcb;
  border-radius: ${radius};
  margin: 20px 20px 0 20px;
  background-color: #ffffff;
  align-items: center;
  flex-direction: row;
  align-content: center;
  justify-content: space-between;
`;

export const ItemListLeft = styled.div`
    display: flex;
    height: 100%;
    width: 70%;
`;

export const ItemListRight = styled.div`
  display: flex;
`;

export const SpanWidth = styled.div`
  display: inline-flex;
  height: 100%;
  overflow: hidden;
  justify-content: flex-start;
  align-items: flex-start;
  align-content: flex-start;
  flex-direction: column;
  min-width: ${(100 / 4).toFixed(2)}%;
`;
