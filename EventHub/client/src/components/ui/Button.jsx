import clsx from "clsx";

const Button = ({
    children,
    variant="primary",
    className="",
    ...props
})=>{

return(

<button

className={clsx(

"rounded-2xl px-6 py-3 font-semibold transition-all duration-300",

variant==="primary" &&

"bg-indigo-600 hover:bg-indigo-700",

variant==="outline" &&

"border border-indigo-500 hover:bg-indigo-600/20",

variant==="danger" &&

"bg-red-500 hover:bg-red-600",

className

)}

{...props}

>

{children}

</button>

)

}

export default Button