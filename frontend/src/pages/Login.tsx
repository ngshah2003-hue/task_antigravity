import React, { useState } from 'react';
import { Form, Button, Container, InputGroup, Card, Row, Col } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import APICallService from '../api/apiCallService';
import { LOGIN } from '../api/apiEndPoints';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { success } from '../global/toast';
import { useAuth } from '../auth';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const { saveAuth, saveCurrentUser } = useAuth();
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    const validationSchema = Yup.object().shape({
        username: Yup.string()
            .required("Username/Email is required"),
        password: Yup.string()
            .required("Password is required"),
    });

    const formik = useFormik({
        initialValues: {
            username: '',
            password: ''
        },
        validationSchema,
        onSubmit: async (values) => {
            setLoading(true);
            try {
                const apiService = new APICallService(
                    LOGIN,
                    { email: values.username, password: values.password }
                );

                const response = await apiService.callAPI();

                if (response) {
                    saveAuth(response.token);
                    saveCurrentUser({ _id: response.user._id });
                    success("Logged in successfully!");
                    navigate('/dashboard');
                }
            } catch (err: any) {
                console.error("Login Error Component Catch:", err);
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <Container fluid className="vh-100 d-flex align-items-center justify-content-center bg-light">
            <Row className="w-100 justify-content-center">
                <Col md={8} lg={6} xl={4}>
                    <Card className="border-0 shadow-lg rounded-4">
                        <Card.Body className="p-5">
                            <div className="text-center mb-4">
                                <h2 className="fw-bold text-primary">Welcome Back</h2>
                                <p className="text-secondary">Sign in to manage your availability</p>
                            </div>

                            <Form onSubmit={formik.handleSubmit}>
                                <Form.Group className="mb-4">
                                    <Form.Label>Username / Email</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text className={`bg-light border-end-0 text-secondary ${formik.touched.username && formik.errors.username ? 'border-danger' : ''}`}>
                                            <FiMail size={18} />
                                        </InputGroup.Text>
                                        <Form.Control
                                            type="text"
                                            placeholder="Enter your username or email"
                                            className={`border-start-0 ps-0 ${formik.touched.username && formik.errors.username ? 'is-invalid' : ''}`}
                                            {...formik.getFieldProps('username')}
                                        />
                                    </InputGroup>
                                    {formik.touched.username && formik.errors.username && (
                                        <div className="text-danger small mt-1">{formik.errors.username}</div>
                                    )}
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Password</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text className={`bg-light border-end-0 text-secondary ${formik.touched.password && formik.errors.password ? 'border-danger' : ''}`}>
                                            <FiLock size={18} />
                                        </InputGroup.Text>
                                        <Form.Control
                                            type={passwordVisible ? 'text' : 'password'}
                                            placeholder="Enter your password"
                                            className={`border-start-0 ps-0 ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`}
                                            {...formik.getFieldProps('password')}
                                        />
                                        <InputGroup.Text
                                            className={`bg-light border-start-0 cursor-pointer ${formik.touched.password && formik.errors.password ? 'border-danger' : ''}`}
                                            onClick={() => setPasswordVisible(!passwordVisible)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            {passwordVisible ? <FiEyeOff /> : <FiEye />}
                                        </InputGroup.Text>
                                    </InputGroup>
                                    {formik.touched.password && formik.errors.password && (
                                        <div className="text-danger small mt-1">{formik.errors.password}</div>
                                    )}
                                </Form.Group>

                                <Button
                                    variant="primary"
                                    type="submit"
                                    className="w-100 py-2 fw-bold text-uppercase d-flex align-items-center justify-content-center gap-2"
                                    disabled={loading || !formik.isValid}
                                >
                                    {loading ? (
                                        <>
                                            Please wait...
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                        </>
                                    ) : (
                                        'Login'
                                    )}
                                </Button>
                            </Form>

                            <div className="text-center mt-4">
                                <span className="text-secondary">Don't have an account? </span>
                                <Link to="/register" className="fw-bold text-decoration-none text-primary">
                                    Sign Up
                                </Link>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;
