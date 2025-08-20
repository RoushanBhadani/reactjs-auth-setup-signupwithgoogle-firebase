import * as Yup from 'yup';

export const initialValues = {
    username:'',
    email:'',
    password:''
}

export const validationSchema = Yup.object({
    username: Yup.string().required('Enter Full Name'),
    email: Yup.string().email('Invalid email format').required('Enter Email'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Enter Password')
})
