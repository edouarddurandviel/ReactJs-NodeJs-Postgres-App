import ButtonLink from "../ButtonLink";
import type { Company } from "../../stores/company/interfaces";
import { ItemList, ItemListRight } from "./style";
import Button from "../Button";
import { Image } from "../../components";
import React from "react";
import Row from "./list";

const Index = ({ data, handleEditModal, handleDeleteItem }: MainListProps) => {
  const date = new Date(data.createdAt);


  return (
    <ItemList key={data.id}>
      <Row>
        <Row.Span>{data.name}</Row.Span>
        {data.imgpath && (
          <Row.Span>
            <Image src={data.imgpath} alt={data.imgpath} width={150} height={100} />
          </Row.Span>
        )}
        <Row.Span>
          {data.activity}{" "}
          {data.addresses &&
            data.addresses.map((e: any) => (
              <React.Fragment key={e.id}>
                <span>{e.street} </span>
                <span>{e.city}</span>
              </React.Fragment>
            ))}
        </Row.Span>
        <Row.Span>
          {data.owner} - {date.toLocaleDateString()}
        </Row.Span>
      </Row>

      <ItemListRight>
        <Button
          content="Edit"
          onClick={() => {
            handleEditModal(data);
          }}
        />

        <Button
          content="Delete"
          onClick={() => {
            handleDeleteItem(data.id);
          }}
        />

        <ButtonLink path={`/detail/${data.id}`} text="View" />
      </ItemListRight>
    </ItemList>
  );
};

interface MainListProps {
  data: any;
  handleEditModal: (data: Company) => void;
  handleDeleteItem: (item: string) => void;
}

export default Index;
