import React, { useState } from 'react';

import * as PopOver from '@radix-ui/react-popover';
import { ChevronDownIcon, Square, SquareCheck, XIcon } from 'lucide-react';
import clsx from 'clsx';

interface IProps {
  options: string[];
  items: string[];
  setItems: (item: string[]) => void;
}

const CustomMultipleSelect: React.FC<IProps> = ({
  options,
  items,
  setItems,
}) => {
  const [dropDownOpen, setDropDownOpen] = useState(false);

  const handleRemoveItem = (item: string) => {
    setItems(items.filter((x) => x !== item));
  }

  const handleAddOrRemoveItem = (item: string) => {
    if (items.includes(item)) {
      setItems(items.filter((x) => x !== item));
    } else {
      setItems([...items, item]);
    }
  }

  return (
    <PopOver.Root open={dropDownOpen}>
      <PopOver.Trigger asChild disabled>
        <div onClick={() => setDropDownOpen(prev => !prev)} className="w-full h-36 px-12 py-9 flex items-center justify-between bg-[#FEFEFE] rounded-[8px] border border-[#FEFEFE] cursor-pointer">
          <div className="flex gap-8">
            {items.length ? (
              items.map((item) => (
                <div
                  key={item}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveItem(item);
                  }}
                  className="flex items-center bg-[#262626] capitalize px-4 py-1 text-[#FEFEFE] text-[12px] rounded-[4px] gap-4 cursor-pointer"
                >
                  {item}
                  <XIcon className="w-7 h-7" fill="#FFFFFF" />
                </div>
              ))
            ) : (
              <span className="text-[12px] text-[#707070]">Choose Label</span>
            )}
          </div>
          <ChevronDownIcon className={clsx("w-12 h-12 transition-transform", { 'rotate-180': dropDownOpen })} />
        </div>
      </PopOver.Trigger>
      <PopOver.Portal>
        <PopOver.Content className="mt-[-5px] w-472 h-auto bg-[#FEFEFE] p-8 flex flex-col gap-4 rounded-b-[8px]">
          {options.map((label) => (
            <div key={label} className="flex gap-4 cursor-pointer" onClick={() => handleAddOrRemoveItem(label)}>
              {!items.includes(label) ? <Square color="#262626" /> : <SquareCheck color="#262626"/>}
              <div className="capitalize text-[#262626] text-[14px] flex justify-center items-center">{label}</div>
            </div>
          ))}
        </PopOver.Content>
      </PopOver.Portal>
    </PopOver.Root>
  )
};

export default CustomMultipleSelect;