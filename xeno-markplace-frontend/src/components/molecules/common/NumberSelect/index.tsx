import React from "react"
import {StylesConfig} from "react-select"
import CreatableSelect from "react-select/creatable"
import {formatPointAmount, handleNumberOnlyInput} from "@constants/utils"
import {Property} from "csstype";
import {ErrorMessage} from "@hookform/error-message";
import {useForm} from "react-hook-form";
import TextAlign = Property.TextAlign;

interface Option {
  label: string
  value: number
}

const createOption = (value: number): Option => ({value, label: formatPointAmount(value)})
const createOptions = (values: number[]): Option[] => values.map(createOption)

const prodEPOOptions = createOptions([10, 100, 300, 500, 1000])
const prodGXEOptions = createOptions([100, 1000, 3000, 5000, 10000])
const prodUXEOptions = createOptions([1000, 10000, 30000, 50000, 100000])

const devEPOOptions = createOptions([10, 100, 300, 500, 1000])
const devGXEOptions = createOptions([100, 1000, 3000, 5000, 10000])
const devUXEOptions = createOptions([1000, 10000, 30000, 50000, 100000])

type Props = {
  width?: string
  height?: string
  placeholder?: string
  textAlign?: TextAlign
  required?: boolean | string
  name: string
  form: ReturnType<typeof useForm<any, any>>
  tokenId?: number
}

const NumberSelect = ({
                        width = '170px',
                        height = '32px',
                        placeholder = '0.00',
                        textAlign = 'left',
                        required = false,
                        name,
                        form,
                        tokenId
                      }: Props) => {
  const [options, setOptions] = React.useState<Option[]>([])
  const [value, setValue] = React.useState<Option | null>()
  const [inputValue, setInputValue] = React.useState('')
  const [focus, setFocus] = React.useState(false)
  const {register, setValue: setFormValue, clearErrors, formState: {errors}} = form

  React.useEffect(() => {
    const notInProd = process.env.NODE_ENV !== 'production'
    switch (tokenId) {
      case 1:
        return setOptions(notInProd ? devGXEOptions : prodGXEOptions)
      case 2:
        return setOptions(notInProd ? devUXEOptions : prodUXEOptions)
      case 4:
        return setOptions(notInProd ? devEPOOptions : prodEPOOptions)
      default:
        setOptions([])
    }
  }, [tokenId])

  React.useEffect(() => {
    const amount = value?.value !== 0 ? value?.value : null
    setFormValue(name, amount || inputValue)
    if (amount) {
      clearErrors(name)
    }
  }, [value, inputValue])

  const styleConfig: StylesConfig = React.useMemo(() => {
    return ({
      control: (base) => ({
        ...base,
        minHeight: height,
        minWidth: width,
        backgroundColor: '#292e36',
      }),
      option: (base) => ({
        ...base,
        color: '#FFFFFF',
        backgroundColor: '#5d88b9',
        textAlign: 'center',
        borderBottom: '1px solid #d5d5d5a2',
        ':hover': {
          backgroundColor: '#96c0f1'
        },
      }),
      placeholder: (base) => ({
        ...base,
      }),
      singleValue: (base) => ({
        ...base,
        color: '#FFFFFF',
        paddingLeft: "5px",
        fontSize: '16px',
      }),
      input: (base) => ({
        ...base,
        width: "150px",
        paddingLeft: "5px",
        gridTemplateColumns: "none",
        color: '#FFFFFF',
      }),
      menuList: (base) => ({
        ...base,
        padding: 0,
      }),
      valueContainer: (base) => ({
        ...base,
        height,
      }),
      indicatorSeparator: () => ({
        display: 'none',
      }),
      indicatorsContainer: (base) => ({
        ...base,
        height,
        width: '17px'
      })
    })
  }, [height])

  const handleCreate = React.useCallback((inputValue: string) => {
    const number = Number.parseFloat(
      inputValue.replaceAll(',', '').replaceAll('.', ',')
    )
    if (isNaN(number)) return

    const newOption = createOption(Math.round(Number.parseFloat(inputValue) * 100) / 100)
    setOptions(
      options => options.find(option => option.label === newOption.label) ? options : [newOption, ...options]
    )
    setValue(newOption)
  }, [])

  return (
    <div className='creatable-select' style={{width, textAlign}}>
      <CreatableSelect
        {...register(name, {required})}
        components={{
          DropdownIndicator: () => <img src="/img/icon-awesome-sort-down-1@1x.png" width={10} height={10} alt=''/>,
          ClearIndicator: () => <></>,
        }}
        instanceId="number"
        onFocus={() => setFocus(true)}
        placeholder={!focus ? placeholder : ''}
        onCreateOption={handleCreate}
        onChange={newValue => setValue(newValue as Option)}
        onInputChange={inputValue => setInputValue(inputValue)}
        onKeyDown={handleNumberOnlyInput}
        onBlur={() => handleCreate(inputValue)}
        styles={styleConfig}
        options={options}
        value={value}
        formatCreateLabel={newValue => newValue}
        name={name}
        isClearable
      />
      <ErrorMessage style={{color: 'red', paddingTop: '2px'}} errors={errors} name={name} as="p"/>
    </div>
  )
}

export default NumberSelect
