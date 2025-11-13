import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import { AuthUIFunctions } from './AuthUIFunctions';
import Alert from '@src/components/alert/Alert';
import Icon from '@src/components/icon/Icon';

export default class ResetPasswordForm extends Component {
    constructor(props) {
        super(props);
    
        this.state = {
            username: '',
            email: '',
            password: '',
            password2: '',
            validPassword: true,
            validPassword2: true,
            errors: [],
            loading: false
        };
        this.token = '';
        this.userId = '';
    }
    addError = (error) => {
        this.setState(prevState => ({
            errors: [...prevState.errors, error]
        }));
    }
    clearError = () => {
        this.setState(prevState => ({
            errors: [],
            validPassword: true,
            validPassword2: true
        }));
    }
    sendData = async () => {
        var isValid = true;
        this.clearError();

        if ( !(this.state.password)){
            this.setState({ validPassword: false });
            this.addError('Пожалуйста, введите пароль.');
            isValid = false;
        }
        if ( !(this.state.password2)){
            this.setState({ validPassword2: false });
            this.addError('Пожалуйста, введите подтверждение пароля.');
            isValid = false;
        }
        if ((this.state.password && this.state.password2) &&  this.state.password != this.state.password2){
            this.setState({ validPassword: false });
            this.setState({ validPassword2: false });
            this.addError('Пароль и подтверждение пароля должны совпадать.');
            isValid = false    
        if (!isValid){
            return;
        }

        var data = {
            password: this.state.password,
            password2: this.state.password2,
            token: this.token,
            userid: this.userId
        };
        this.setState({ 
            loading: true,
            status: 'info',
            message: 'Пожалуйста, подождите, пока мы не проверим ваши данные и не сбросим ваш пароль.'
        });
        try {
            let response = await axios.post('/api/auth/resetpassword', data);
            this.setState({ errors: AuthUIFunctions.handleResponse(response), loading: false});
            if (response.data.result){
                this.setState({status: 'success', message: 'Мы сбросим ваш пароль, и вы будете перенаправлены через несколько секунд.'});
            } else {
                this.setState({status: ''});
            }
        } catch(ex) {
            console.log('Exception occured trying to send the register request');
            console.log(ex);
            this.setState({ errors: ['Во время этого запроса произошла некоторая ошибка... пожалуйста, повторите попытку.'], loading: false });
        }
    }
    handleChange = (event) =>  {
        this.setState({ [event.target.name]: event.target.value});
    }
    render(){
        this.userId = this.props.match.params.userid;
        this.token = this.props.match.params.token;
        return (
            <div className="form-container">
                <div className="text-center mb-2 mt-2">
                    <div className="auth-logo">
                        <img src="/static/media/logo.png" />
                    </div>
                </div>
                <div className="text-center mb-5 mt-3">
                    <h1>Сбросьте свой пароль</h1>
                </div>
                <div className="form-group">
                    <label htmlFor="inputPassword">Пароль</label>
                    <input type="password" id="inputPassword" 
                        className={this.state.validPassword ? 'form-control' : 'form-control non-valid'}
                        onChange={this.handleChange} name="password" />
                </div>
                <div className="form-group">
                    <label htmlFor="inputPassword">Подтверждение пароля</label>
                    <input type="password" id="inputPassword2" 
                        className={this.state.validPassword2 ? 'form-control' : 'form-control non-valid'}
                        onChange={this.handleChange} name="password2" />
                </div>
                <div className="text-center mb-5 mt-5">
                    <div className="col-md-12">
                        <button className="btn btn-lg btn-primary" onClick={this.sendData} >
                            {this.state.loading ? <Icon icon="circle-notch" className="fa-spin" size="xs" spin /> : ''}
                            Отправить
                        </button>
                    </div>
                </div>
                <div className="row text-center">
                    <p className="w-100">У вас уже есть учетная запись? Регистрироваться <Link to="/auth/login">здесь</Link>.</p>
                </div>
                { this.state.errors.length ? <Alert status={'error'} message={this.state.errors} /> : null }
                {this.state.status ? <Alert status={this.state.status} message={this.state.message} />: null}
            </div>
        );
    }
}