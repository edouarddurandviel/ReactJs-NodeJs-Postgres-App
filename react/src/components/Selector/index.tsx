import { useEffect, useRef, useState } from "react";
import {
  SelectedValue,
  SelectorCommand,
  SelectorHeader,
  SelectorLabel,
  SelectorList,
  SelectorListWrapper,
  SelectorStatus,
  SelectPlaceholder,
  InputError
} from "./styles";
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useController, type Control, type FieldValues, type Path } from "react-hook-form";

const Index = ({ control, data, name, label }: SelectorProps<any>) => {
  const {
    field,
    fieldState: { error },
  } = useController<any>({ name, control });

  const selectorRef = useRef<any>(null);
  const [state, setState] = useState<{open: boolean, option: any, state: any}>({
    open: false,
    option: null, 
    state: null
  });

  useEffect(() => {
    const handleClick = (e: Event) => {
      if (selectorRef.current && !selectorRef.current.contains(e.target)) {
        setState((prevState) => ({
          ...prevState,
          open: false
        }));
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);

  return (
      <SelectPlaceholder>
        <SelectorLabel htmlFor="company">{label}</SelectorLabel>
        <SelectorHeader role="combobox" aria-expanded={state.open} ref={selectorRef}>
          <SelectedValue
            tabIndex={0}
            auto-complete="off"
            aria-autocomplete="list"
            readOnly
            name={field.name}
            value={field.value.length ? field.value : "Select a value"}
            onFocus={() => {
              setState((prevState) => ({
                ...prevState,
                open: true
              }));
            }}
          />

          {state.open && (
            <SelectorListWrapper>
              {data &&
                data.map((option) => (
                  <SelectorList
                    role="option"
                    aria-checked={state.option === option}
                    onClick={() => {
                      field.onChange(option);
                      setState((prevState) => ({
                        ...prevState,
                        open: false
                      }));
                    }}
                    key={option}
                  >
                    {option}
                  </SelectorList>
                ))}
            </SelectorListWrapper>
          )}

       
          <SelectorStatus
            disabled={!field.value.length}
            onClick={() => {
              field.onChange("");
              setState((prevState) => ({
                ...prevState,
                option: null
              }));
            }}
          ><X size={20} strokeWidth={2} /></SelectorStatus>
          
          {/* {spinner && "loader"} */}

          <SelectorCommand
            aria-label={state.open ? "Close options" : "Open options"}
            onClick={() => {
              setState((prevState) => ({
                ...prevState,
                open: !prevState.open,
                option: null
              }));
            }}
          >
            {!state.open && 
              (<ChevronDown size={20} strokeWidth={2} />) || 
              (<ChevronUp size={20} strokeWidth={2} />)
            }
          </SelectorCommand>
          </SelectorHeader>
     

        {error && (
          <InputError role="alert">{error.message}</InputError>
        )}
      </SelectPlaceholder>
  );
};

interface SelectorProps<T extends FieldValues> {
  spinner: boolean;
  data: string[];
  name: Path<T>;
  control?: Control<T>;
  label?: string;
  type?: string;
  hidden?: boolean;
  style?: {};
}

export default Index;
