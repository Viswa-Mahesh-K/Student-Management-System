import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {studentSchema} from "../lib/studentSchema"

const StudentForm = ({addOn}) => {
    const {register,handleSubmit,reset,formState:{errors}} = useForm({resolver: zodResolver(studentSchema)});

    const submit = (data) => {
        addOn(data);
        reset();
    }

  return (
    <div>
        <form onSubmit={handleSubmit(submit)} className="space-y-3">
            <div>
                <label htmlFor="student-name" className="mb-1 block text-sm">Full name</label>
                <input id="student-name" {...register("Name")} placeholder="Enter name" className="h-10 w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-slate-500"/>
                <p className="mt-1 text-xs text-red-600">{errors.Name?.message}</p>
            </div>

            <div>
                <label htmlFor="student-email" className="mb-1 block text-sm">Email</label>
                <input id="student-email" type="email" {...register("email")} placeholder="Enter email" className="h-10 w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-slate-500"/>
                <p className="mt-1 text-xs text-red-600">{errors.email?.message}</p>
            </div>

            <div>
                <label htmlFor="student-age" className="mb-1 block text-sm">Age</label>
                <input id="student-age" type="number" {...register("age", {valueAsNumber: true})} placeholder="Age" className="h-10 w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-slate-500"/>
                <p className="mt-1 text-xs text-red-600">{errors.age?.message}</p>
            </div>

            <div>
                <label htmlFor="student-department" className="mb-1 block text-sm">Department</label>
                <select id="student-department" {...register("department")} className="h-10 w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-slate-500">
                    <option value="">Select department</option>
                    <option value="CSE">CSE</option>
                    <option value="ECE">ECE</option>
                    <option value="MECH">MECH</option>
                    <option value="CSBS">CSBS</option>
                </select>
                <p className="mt-1 text-xs text-red-600">{errors.department?.message}</p>
            </div>

            <button type="submit" className="h-10 w-full rounded bg-slate-800 px-4 text-sm font-medium text-white hover:bg-slate-700">Add student</button>
        </form>
    </div>
  )
}

export default StudentForm