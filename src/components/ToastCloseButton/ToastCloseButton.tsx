import { X } from "lucide-react";

const ToastCloseButton = ({ closeToast }: { closeToast: () => void }) => (
    <div className="ml-1">
        <button
            onClick={closeToast}
            className="ml-auto bg-transparent border-0 mt-2 text-black cursor-pointer"
        >
            <X className="w-4 h-4" />
        </button>
    </div>
);
export default ToastCloseButton;