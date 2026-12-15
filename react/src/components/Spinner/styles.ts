import { LoaderCircle } from "lucide-react";
import styled from "styled-components";

export const Spinners = styled.div`
  margin: 0;
  box-sizing: border-box;
  padding: 5px;
  height: 30px;
  width: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const SpinnerLoaderCircle = styled(LoaderCircle)`
  animation: spin 0.8s linear infinite;


  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

`