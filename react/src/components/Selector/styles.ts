import styled from "styled-components";

interface AlertProps {
  color: string;
}

const height = "30px";

export const Alert = styled.div<AlertProps>`
  display: flex;
  padding: 10px;
  background: #ffff;
  border: 1px solid ${({ color }) => color};
  border-radius: 5px;
  width: 250px;
  height: 100px;
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 100000;
`;

export const SelectPlaceholder = styled.div`
 display: flex;
  position: relative;
  float: left;
      height: 36px;
  font-size: 16px;
  flex-direction: column;
  width: 300px;
  height: calc(${height} + 25px);
  line-height: ${height};
  padding: 10px 10px 10px 0;
  box-sizing: border-box;
  margin: 0;
  z-index: 0;
`;

export const SelectorLabel = styled.label`
  color: #000000;
  font-size: 14px;
  line-height: 20px;
  display: block;
  padding: 0 0 2px 0;
   box-sizing: border-box;
`;

export const SelectorHeader = styled.div`
 display: flex;
    position: relative;
    box-sizing: border-box;
    width: 300px;
    float: left;
    z-index: 10;
    flex-direction: row;
    align-content: center;
    text-transform: none;
    justify-content: space-between;
    align-items: center;
    border-top-right-radius: 4px;
    border-top-left-radius: 4px;
    border: 1px solid grey;
`;

export const SelectedValue = styled.input`
  border: none;
  position: relative;
  height: 26px;
  box-sizing: border-box;
  padding: 0 0 0 8px !important;
  font-size: 14px;
  margin: 0;
  width: calc(300px - 60px) !important;
  cursor: pointer;

  &:focus-visible{
    border: none;
     outline: none;
    }
`;

export const SelectorListWrapper = styled.div`
  cursor: pointer;
  position: absolute;
  background: white;
  left: -1px;
  top: 28px;
  z-index: 10;
  width: 100%;
  max-height: 120px;
  padding: 0px;
  margin: 0px;
  border-radius: 0 0 4px 4px;
  border-bottom: 1px solid grey;
  border-left: 1px solid grey;
  border-right: 1px solid grey;

  scrollbar-color: #0b4f4a;
  scrollbar-button: none;
  scrollbar-track: transparent;
  scrollbar-thumb: border-radius: 0;

  overflow-x: hidden;
  overflow-y: auto;
  transition: opacity .1s ease;


  &::-webkit-scrollbar {
    width: 6px;
    background: #e3e3e3;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #999;
    border-radius: 0;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #666;
  }

  &::-webkit-scrollbar-button {
    display: none;
  }
}
`;

export const SelectorList = styled.div`
  height: ${height};
  width: 100%;
  box-sizing: border-box;
  padding: 4px 10px;
  line-heigth: 18px;
  height: 26px;
  margin: 0px;
  background-color: white;
`;

export const SelectorStatus = styled.button`
  margin: 0;
  display: block;
  cursor: pointer;
  box-sizing: border-box;
  padding: 5px;
  height: ${height};
  width: ${height};
  background-color: green;
  &:disabled {
    display: none;
  }
`;

export const SelectorCommand = styled.button`
  margin: 0;
  display: block;
  cursor: pointer;
  box-sizing: border-box;
  padding: 5px;
  height: ${height};
  width: ${height};
  background-color: yellow;
`;

export const InputError = styled.span`
  line-height: 15px;
`;


