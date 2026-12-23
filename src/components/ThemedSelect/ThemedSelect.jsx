import { useEffect, useRef, useState } from "react";
import "./ThemedSelect.css";

function ThemedSelect({ id, name, value, options, placeholder, onChange }) {
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);
  const selectedIndex = options.findIndex((option) => option.value === value);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(selectedIndex >= 0 ? selectedIndex : 0);
  const listboxId = `${id}-listbox`;
  const activeOptionId = isOpen ? `${id}-option-${activeIndex}` : undefined;
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isOpen]);

  const openListbox = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const chooseOption = (option, index) => {
    onChange(option.value);
    setActiveIndex(index);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const currentIndex = isOpen
        ? activeIndex
        : selectedIndex >= 0
          ? selectedIndex
          : event.key === "ArrowDown"
            ? -1
            : 0;
      const nextIndex =
        event.key === "ArrowDown"
          ? (currentIndex + 1) % options.length
          : (currentIndex - 1 + options.length) % options.length;
      setActiveIndex(nextIndex);
      setIsOpen(true);
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
      setIsOpen(true);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (isOpen) {
        chooseOption(options[activeIndex], activeIndex);
      } else {
        openListbox();
      }
    }
  };

  return (
    <div
      className="themed-select"
      ref={rootRef}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <input type="hidden" name={name} value={value} />
      <button
        aria-activedescendant={activeOptionId}
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`themed-select__trigger${isOpen ? " is-open" : ""}${selectedOption ? "" : " is-placeholder"}`}
        id={id}
        onClick={() => (isOpen ? setIsOpen(false) : openListbox())}
        onKeyDown={handleKeyDown}
        ref={triggerRef}
        role="combobox"
        type="button"
      >
        <span>{selectedOption?.label || placeholder}</span>
        <span aria-hidden="true" className="themed-select__chevron" />
      </button>
      <ul
        aria-labelledby={id}
        className="themed-select__listbox"
        hidden={!isOpen}
        id={listboxId}
        role="listbox"
      >
        {options.map((option, index) => (
          <li
            aria-selected={option.value === value}
            className="themed-select__option"
            data-active={index === activeIndex}
            id={`${id}-option-${index}`}
            key={option.value}
            onClick={() => chooseOption(option, index)}
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActiveIndex(index)}
            ref={(element) => {
              optionRefs.current[index] = element;
            }}
            role="option"
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ThemedSelect;
