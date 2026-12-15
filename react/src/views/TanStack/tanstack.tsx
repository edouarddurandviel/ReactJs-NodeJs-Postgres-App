import { useState } from "react";
import { useOneCompanyQueryHook } from "./hooks/company-hook";
import Button from "../../components/Button";
import { useCompaniesQueryHook } from "./hooks/companies-hook";
import { List, Unordered, Viewer } from "./styles";
import { Spinner } from "../../components";

const Index = () => {
  const [companyId, setCompanyId] = useState<number | null>(null);

  const { companies, isFetchingCompanies } = useCompaniesQueryHook();
  const { company, updateCompany, isFetchingCompany, deleteCompany } =
    useOneCompanyQueryHook(companyId);

  return (
    <div>
      <h3>TanStack query</h3>
      <p>
        Get all companies, <strong>paginate</strong> and view each{" "}
        <strong>company detail card</strong>
      </p>
      <div>
        {isFetchingCompanies && <span>Loading...</span>}
        {companies.isError && <span>Error...</span>}
      </div>
      <Unordered>
        {companies &&
          companies.data &&
          companies.data.map((c: any) => (
            <>
              <List key={c.id}>{c.name}
                <Button
                  key={`${c.id}-view`}
                  content="view"
                  onClick={() => {
                    setCompanyId(c.id);
                  }}
                />
                <Button
                  key={`${c.id}-del`}
                  content="delete"
                  disabled={true}
                  onClick={() => {
                    deleteCompany(c.id);
                  }}
                />
              </List>
            </>
          ))}
      </Unordered>

      {(company && company.data && (
 
          <Viewer>
            <div>Name: {company.data.name}</div>
            <div>Activity: {company.data.activity}</div>
            <div>Owner: {company.data.owner}</div>
          </Viewer>

      )) ||
        (isFetchingCompany && <Spinner content="Is fetching company..." />)}

      <Button
        content="update"
        disabled={true}
        onClick={() => {
          updateCompany({
            id: Date.now(),
            title: "Do Laundry",
          });
        }}
      />
    </div>
  );
};

export default Index;
