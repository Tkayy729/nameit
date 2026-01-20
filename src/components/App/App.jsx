import React from 'react';
import './App.css';
import { Header } from '../Header/Header';

export default class App extends React.Component {
    constructor() {
        super();

        this.state = {
            headerText: 'Name It',
        };
    }
    render() {
        return (
            <div>
                <Header headerTitle={this.state.headerText} />
            </div>
        );
    }
}
