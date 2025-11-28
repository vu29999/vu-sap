


import React from "react";
import { MagnifyingGlass } from "phosphor-react";

interface SearchProps {
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    handleSearch?: () => void;
}
const Search = ({
    placeholder = "Search",
    value,
    onChange,
    onKeyDown,
    onFocus,
    onBlur,
    handleSearch,
}: SearchProps) => (
    <div className="flex items-center gap-[.8rem] bg-neutral-10 p-[1.2rem] border border-neutral-200 rounded-[1rem] w-full">
        <button
            type="button"
            className="cursor-pointer text-neutral-500 hover:text-neutral-700"
            onClick={handleSearch}
        >
            {/* <MagnifyingGlass
                size="2rem"
                weight="light"
                className="group-focus-within:text-neutral-900"
                
                
            /> */}
            <MagnifyingGlass size={20} weight="light" className="text-neutral-60 cursor-pointer" />
        </button>
        <input
            type="text"
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={placeholder}
            className="bg-transparent border-none outline-none w-full font-normal text-sx-p text-neutral-100 placeholder:text-neutral-60"
        />
    </div>
);

export default Search;



// import React from "react";
// import { MagnifyingGlass } from "phosphor-react";


// interface SearchProps {
//     placeholder?: string;
// }


// const Search = ({ placeholder = "Search" }: SearchProps) => (
//     <div className="flex items-center gap-[.8rem] bg-neutral-10 p-[1.2rem] border border-neutral-200 rounded-[1rem] w-full">
//         <MagnifyingGlass size={20} weight="light" className="text-neutral-500" />
//         <input
//             type="text"
//             placeholder={placeholder}
//             className="bg-transparent border-none outline-none w-full font-normal text-med-p text-neutral-500 placeholder:text-neutral-500"
//         />
//     </div>
// );

// export default Search;


// import React from "react";
// import { MagnifyingGlass } from "phosphor-react";

// interface SearchProps {
//     placeholder?: string;
//     value?: string;
//     onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
//     onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
//     onFocus?: () => void;
//     onBlur?: () => void;
// }

// const Search = ({
//     placeholder = "Search",
//     value,
//     onChange,
//     onKeyDown,
//     onFocus,
//     onBlur,
// }: SearchProps) => (
//     <div className="flex items-center gap-[.8rem] bg-neutral-10 p-[1.2rem] border border-neutral-200 rounded-[1rem] w-full">
//         <MagnifyingGlass size={20} weight="light" className="text-neutral-60 cursor-pointer" />
//         <input
//             type="text"
//             placeholder={placeholder}
//             value={value}
//             onChange={onChange}
//             onKeyDown={onKeyDown}
//             onFocus={onFocus}
//             onBlur={onBlur}
//             className="bg-transparent border-none outline-none w-full font-normal text-sx-p text-neutral-100 placeholder:text-neutral-60"
//         />
//     </div>
// );

// export default Search;

