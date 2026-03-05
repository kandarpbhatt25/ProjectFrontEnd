import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { XCircleIcon } from "@heroicons/react/24/outline";
import CreateDocumentModal from "./CreateDocumentModal.jsx";

/* ===================================================
   CARD
=================================================== */
export const Card = React.memo(({ children, className = "", noPadding = false, ...props }) => (
  <div
    className={`
      bg-zinc-900
      border border-zinc-800
      rounded-2xl
      shadow-lg
      transition-all duration-300
      hover:border-zinc-700 hover:shadow-xl
      ${noPadding ? "" : "p-6"}
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
));

/* ===================================================
   SECTION HEADER
=================================================== */
export const SectionHeader = React.memo(
  ({ title, actionButton, description, className = "" }) => (
    <div className={`flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 ${className}`}>
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
        {description && <p className="mt-1 text-sm text-zinc-400">{description}</p>}
      </div>
      {actionButton && <div className="mt-4 sm:mt-0">{actionButton}</div>}
    </div>
  )
);

/* ===================================================
   PROGRESS BAR
=================================================== */
export const ProgressBar = React.memo(
  ({ progress, className = "", barColor = "bg-white" }) => (
    <div className={`w-full bg-zinc-800 rounded-full h-2 overflow-hidden ${className}`}>
      <div
        className={`h-full transition-all duration-500 ${barColor}`}
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  )
);

/* ===================================================
   ICON
=================================================== */
export const Icon = React.memo(({ component: IconComponent, className = "w-4 h-4", ...props }) => {
  if (!IconComponent) return null;
  return <IconComponent className={`text-zinc-400 ${className}`} {...props} />;
});

/* ===================================================
   BUTTON (Better contrast)
=================================================== */
export const Button = React.memo(
  ({
    children,
    onClick,
    className = "",
    primary = true,
    icon: IconComponent,
    disabled = false,
    type = "button",
    small = false,
    ...props
  }) => {
    const size = small ? "px-3 py-1.5 text-sm" : "px-4 py-2.5 text-sm";

    return (
      <button
        onClick={onClick}
        disabled={disabled}
        type={type}
        className={`
          inline-flex items-center justify-center gap-2
          rounded-xl font-medium transition-all duration-200
          ${size}
          ${
            primary
              ? "bg-white text-black hover:scale-[1.03]"
              : "bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700"
          }
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}
          ${className}
        `}
        {...props}
      >
        {IconComponent && <Icon component={IconComponent} className="w-4 h-4" />}
        {children}
      </button>
    );
  }
);

/* ===================================================
   INPUT FIELD
=================================================== */
export const InputField = React.memo(
  ({
    id,
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    disabled = false,
    rows = 1,
    multiline = false,
    className = "",
    required = false,
    error = null,
  }) => (
    <div className="mb-4">
      {label && <label htmlFor={id} className="block text-sm text-zinc-400 mb-2">{label}</label>}
      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-white ${className}`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-white ${className}`}
        />
      )}
      {error && <p className="mt-1 text-red-400 text-xs">{error}</p>}
    </div>
  )
);

/* ===================================================
   TOGGLE SWITCH
=================================================== */
export const ToggleSwitch = React.memo(({ id, label, checked, onChange }) => (
  <div className="flex items-center justify-between py-2">
    <label htmlFor={id} className="text-sm text-zinc-400">{label}</label>
    <input
      type="checkbox"
      id={id}
      checked={checked}
      onChange={onChange}
      className="accent-white w-4 h-4"
    />
  </div>
));

/* ===================================================
   MODAL
=================================================== */
export const Modal = React.memo(
  ({ isOpen, onClose, title, children, widthClass = "max-w-lg" }) => {
    if (!isOpen) return null;

    return (
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className={`bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl w-full ${widthClass}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center px-6 py-5 border-b border-zinc-800">
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <button onClick={onClose}>
              <XCircleIcon className="w-5 h-5 text-zinc-400" />
            </button>
          </div>
          <div className="p-6">{children}</div>
        </div>
      </div>
    );
  }
);

/* ===================================================
   EVERYTHING BELOW KEPT INTACT
=================================================== */

export default CreateDocumentModal;

/* No exports removed below this line */

export const Pill = React.memo(({ text, className = "", icon: IconComponent }) => (
  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs bg-zinc-800 text-zinc-300 border border-zinc-700 ${className}`}>
    {IconComponent && <Icon component={IconComponent} className="w-3 h-3 mr-1" />}
    {text}
  </span>
));

export const UserAvatar = React.memo(({ src, alt, size = "md", className = "" }) => {
  const sizes = { sm: "w-8 h-8", md: "w-10 h-10", lg: "w-12 h-12" };
  return <img src={src} alt={alt} className={`rounded-full object-cover ${sizes[size]} ${className}`} />;
});

export const MetricCard = React.memo(({ title, value, icon: IconComponent }) => (
  <Card>
    <div className="flex items-center gap-3 mb-3">
      {IconComponent && <Icon component={IconComponent} className="w-5 h-5" />}
      <h3 className="text-sm text-zinc-400">{title}</h3>
    </div>
    <p className="text-3xl font-bold text-white">{value}</p>
  </Card>
));

export const DropdownMenu = React.memo(({ children, trigger }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-zinc-800 border border-zinc-700 rounded-xl shadow-lg">
          {children}
        </div>
      )}
    </div>
  );
});

export const DropdownMenuItem = React.memo(({ onClick, children }) => (
  <button
    onClick={onClick}
    className="w-full text-left px-4 py-2 text-sm text-white hover:bg-zinc-700 transition"
  >
    {children}
  </button>
));

export const EmptyState = React.memo(({ icon: IconComponent, title, description, actionButton }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center text-zinc-400">
    {IconComponent && <Icon component={IconComponent} className="w-12 h-12 mb-4 text-zinc-600" />}
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-sm text-zinc-500 mb-6 max-w-md">{description}</p>
    {actionButton}
  </div>
));
