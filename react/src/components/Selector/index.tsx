import { useCallback, useEffect, useRef, useState } from "react";
import {
  SelectedValue,
  SelectorCommand,
  SelectorHeader,
  SelectorLabel,
  SelectorList,
  SelectorListWrapper,
  SelectorStatus,
  SelectPlaceholder,
  InputError,
  Spinner,
  SpinnerLoaderCircle
} from "./styles";
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useController, type Control, type FieldValues, type Path } from "react-hook-form";

const Index = ({ control, data, name, label, spinner }: SelectorProps<any>) => {
  const {
    field,
    fieldState: { error },
  } = useController<any>({ name, control });

  const [count, setCount] = useState(-1);
  const [dataState, setDataState] = useState<{open: boolean, data: any}>({open: false, data: null});
  const [defaultState, setDefaultState] = useState<{ item: string; selected: boolean }[]>([]);
  const selectorRef = useRef<any>(null);

  useEffect(() => {
    if(data){
      setDefaultState(
        data.map((item: any) => ({
          item: item,
          selected: false
        })    
      ))
    }
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [data]);

  useEffect(() => {
 if(defaultState && defaultState.length){
        setDataState({
          open: false,
          data: defaultState
        })
      }
  }, [defaultState])


  

   const handleClick = (e: Event) => {
      if (selectorRef.current && !selectorRef.current.contains(e.target)) {
        setDataState((prevState) => ({
          ...prevState,
          open: false
        }));
      }
    };

    const updateStateObject = useCallback((option: any, open: boolean) => {
        const updated = data.map((e: any) => ({
              ...e,
              item: e.item,
              selected: e.item === option.item ? true: false
          }));

          setDataState((prevState) => ({
            ...prevState,
            data: updated,
            open: open
          }));
    }, [defaultState])




    const handleKeyDown = (event: any) => {
      let nextCount: any;
      
      if(event.key === "ArrowDown"){
        event.preventDefault();
        nextCount = (count + 1) % data.length;
      }

      if(event.key === "ArrowUp"){
        event.preventDefault();
        const prevCount = (count === 0 || count === -1) && 1 || count
        nextCount = (prevCount - 1) % data.length;
      }

      if(event.key === "ArrowDown" || event.key === "ArrowUp"){
        event.preventDefault();
        setCount(nextCount);
        const update =  data.map((e: any, index) => ({
              item: e,
              selected: index === nextCount ? true : false
          }));

        setDataState((prevState) => ({
          ...prevState,
          data: update
        }));
      }

      if(event.key === "Enter"){
        setDataState((prevState) => ({
          ...prevState,
          open: false
        }));
      }
    };


  return (
      <SelectPlaceholder>
        <SelectorLabel htmlFor="company">{label}</SelectorLabel>
        <SelectorHeader role="listbox" aria-expanded={dataState.open} ref={selectorRef}>
          <SelectedValue
            tabIndex={0}
            auto-complete="off"
            aria-atomic="true"
            aria-live="assertive"
            aria-autocomplete="list"
            role="alert"
            readOnly
            name={field.name}
            value={field.value.length ? field.value : "Select a value"}
            onFocus={() => {
              setDataState((prevState) => ({
                ...prevState,
                open: true
              }));
            }}
            onKeyDown={handleKeyDown} />

          {dataState.open && (
            <SelectorListWrapper>
              {defaultState && defaultState.length &&
                defaultState.map((option: any) => (
                  <SelectorList
                    role="option"
                    aria-checked={option.selected}
                    className={option.selected}
                    onClick={async () => {
                      field.onChange(option.item);
                      updateStateObject(option, false);
                    }}
                    key={option.item}
                  >
                    {option.item} {option.selected && "- selected"}
                  </SelectorList>
                ))}
            </SelectorListWrapper>
          )}

       
          <SelectorStatus
            disabled={!field.value.length}
            onClick={() => {
              field.onChange("");
              setDataState((prevState) => ({
                ...prevState,
                data: defaultState,
                open: false
              }));
            }}
          ><X size={20} strokeWidth={2} /></SelectorStatus>
          
          {spinner && <Spinner>
            <SpinnerLoaderCircle size={20} strokeWidth={2} />
            </Spinner>
            }

          <SelectorCommand
            aria-label={dataState.open ? "Close options" : "Open options"}
            onClick={() => {
              setDataState((prevState) => ({
                ...prevState,
                open: !prevState.open,
              }));
            }}
          >
            {!dataState.open && 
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
  data: string[];
  name: Path<T>;
  label: string;
  control: Control<T>;
  spinner?: boolean;
  type?: string;
  hidden?: boolean;
  style?: {};
}

export default Index;
