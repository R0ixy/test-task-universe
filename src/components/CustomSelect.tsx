"use client";

import React, { useState } from 'react';
import * as PopOver from '@radix-ui/react-popover';
import { ChevronDownIcon, CheckIcon } from 'lucide-react';
import clsx from 'clsx';

interface IProps {
  options: { label: string; value: string }[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
}

const CustomSelect: React.FC<IProps> = ({
  options,
  value,
  onChange,
  placeholder = '',
}) => {
  const [dropDownOpen, setDropDownOpen] = useState(false);

  const handleSelect = (item: string) => {
    onChange(item);
    setDropDownOpen(false);
  };

  return (
    <PopOver.Root open={dropDownOpen} onOpenChange={setDropDownOpen}>
      <PopOver.Trigger asChild>
        <div
          onClick={() => setDropDownOpen(prev => !prev)}
          className="w-full h-36 px-12 py-9 flex items-center justify-between bg-[#FEFEFE] rounded-[8px] border border-[#FEFEFE] cursor-pointer"
        >
          <div className="flex gap-8">
            {value ? (
              <span className="capitalize text-[12px] text-[#262626]">
                {value}
              </span>
            ) : (
              <span className="text-[12px] text-[#707070]">
                {placeholder}
              </span>
            )}
          </div>
          <ChevronDownIcon
            className={clsx('w-12 h-12 transition-transform', {
              'rotate-180': dropDownOpen,
            })}
          />
        </div>
      </PopOver.Trigger>

      <PopOver.Portal>
        <PopOver.Content
          sideOffset={-5}
          className={clsx(
            'w-[var(--radix-popover-trigger-width)]',
            'bg-[#FEFEFE] p-8 flex flex-col gap-4 rounded-b-[8px]'
          )}
        >
          {options.map(option => {
            const isSelected = option.value === value;

            return (
              <div
                key={option.value}
                className="flex items-center justify-between cursor-pointer"
                onClick={() => handleSelect(option.value)}
              >
                <div className="capitalize text-[#262626] text-[14px] flex items-center">
                  {option.label}
                </div>

                {isSelected && (
                  <CheckIcon className="w-10 h-10" color="#262626" />
                )}
              </div>
            );
          })}
        </PopOver.Content>
      </PopOver.Portal>
    </PopOver.Root>
  );
};

export default CustomSelect;
