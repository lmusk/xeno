import React, { useEffect, useState } from "react";
import { useTranslation } from "next-export-i18n";

export interface IProps {
  template?: "Selection" | "Dropdown";
  onChange: (value: string) => void;
  options: { value: string, label: string, selected?: boolean }[];
}

const Dropdown = ({ options, onChange, template = "Selection" }: IProps) => {
  const [show, setShow] = useState<boolean>(false);
  const [data, setData] = useState<{ value: string, label: string }>(options.find(opt => opt.selected) || options[0]);
  const { t } = useTranslation();

  useEffect(() => {
    onChange(data.value);
  }, [data]);

  if (template === "Selection") {
    return <div className="selecter btn" onClick={() => setShow(!show)}>
      <div className="selecter_header">{t(data.label)}</div>
      <img className="icon-awesome-sort" src="/img/icon-awesome-sort-down-1@1x.png"
           alt="Icon awesome-sort" />
      {show && <div className="selecter_option active">
        {options.map((option, index) =>
          <div key={index} onClick={() => setData(option)}>{t(option.label)}</div>)}
      </div>}
    </div>
  }

  return <div className="selecter" onClick={() => setShow(!show)}>
    <div className="selecter_header accordionBtn">
      <p>{t(data.label)}</p>
      <img className="icon-awesome-sort add-picon" src="/img/icon-awesome-sort-down-1@1x.png" alt="Icon awesome-sort"/>
    </div>
    {show && <div className="selecter_option active">
      {options.map((option, index) =>
        <div key={index} onClick={() => setData(option)}>{t(option.label)}</div>)}
    </div>}
  </div>
};

export default Dropdown;
