import { toast as sonnerToast } from 'sonner';

type ToastOpts = Parameters<typeof sonnerToast>[1];

const baseToast = (title: string, options?: ToastOpts) => sonnerToast(title, options);

export const toast = Object.assign(baseToast, {
  success: (msg: string, options?: ToastOpts) => sonnerToast.success(msg, options),
  error: (msg: string, options?: ToastOpts) => sonnerToast.error(msg, options),
  warning: (msg: string, options?: ToastOpts) => sonnerToast.warning(msg, options),
  info: (msg: string, options?: ToastOpts) => sonnerToast.info(msg),
});

export const useToast = () => ({
  toast,
  success: toast.success,
  error: toast.error,
  warning: toast.warning,
  info: toast.info,
});
