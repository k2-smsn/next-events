'use client'

import { useFormStatus } from 'react-dom'

export default function SubmitButton() {
   const { pending } = useFormStatus()

   return (
      <button
         type="submit"
         disabled={pending}
         className="button button-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
         {pending ? 'Processing…' : 'Proceed to Payment'}
      </button>
   )
}