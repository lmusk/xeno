import React, {useEffect} from "react"
import Select, {DropdownIndicatorProps, StylesConfig} from "react-select"
import {Property} from "csstype";
import TextAlign = Property.TextAlign;

export interface Option {
  label: string
  value: string
}
type Props = {
  width?: string
  height?: string
  placeholder?: string
  textAlign?: TextAlign
  required?: boolean
  name: string
  options: Option[]
  defaultValue?: string
  form: {
    register: any
    setValue: any
  }
}

const FormSelect = ({
                        width = '170px',
                        height = '32px',
                        placeholder = 'Select',
                        textAlign = 'left',
                        required = false,
                        options,
                        defaultValue,
                        name,
                        form
                      }: Props) => {
  const [value, setValue] = React.useState<Option | null>()
  const { register, setValue: setFormValue } = form

  useEffect(() => {
    setFormValue(name, value?.value ?? defaultValue ?? null)
  }, [value])

  const styleConfig: StylesConfig = {
    control: (base) => ({
      ...base,
      minHeight: height,
      minWidth: width,
      // border: '1px solid var(--button-border-color)',
      background: 'linear-gradient(0deg, rgba(9, 43, 96, 1) 0%, rgba(0, 95, 214, 1) 100%)',
    }),
    option: (base) => ({
      ...base,
      color: '#FFFFFF',
      backgroundColor: '#5d88b9',
      textAlign: 'center',
      ':hover': {
        backgroundColor: '#96c0f1'
      },

    }),
    placeholder: (base) => ({
      ...base,
      fontSize: '16px',
      color: '#FFFFFF',
    }),
    singleValue: (base) => ({
      ...base,
      color: '#FFFFFF',
      marginTop: '0px',
      fontSize: '16px',
    }),
    input: (base) => ({
      ...base,
      color: '#FFFFFF',
    }),
    menuList: (base) => ({
      ...base,
      padding: 0
    }),
    valueContainer: (base) => ({
      ...base,
    }),
    indicatorSeparator: () => ({
      display: 'none',
    }),
    indicatorsContainer: (base) => ({
      ...base,
      width: '17px'

})
  }

  return (
    <div className='form-select' style={{width, textAlign}}>
      <Select
        {...register(name, {required})}
        components={{
          DropdownIndicator: () => <img src="/img/icon-awesome-sort-down-1@1x.png" width={10} height={10} alt=''/>
        }}
        isSearchable={false}
        placeholder={placeholder}
        onChange={newValue => setValue(newValue as Option)}
        styles={styleConfig}
        options={options}
        defaultValue={options.filter(option =>
          option.value === defaultValue) || placeholder}
        name={name}
      />
    </div>
  )
}

export default FormSelect
