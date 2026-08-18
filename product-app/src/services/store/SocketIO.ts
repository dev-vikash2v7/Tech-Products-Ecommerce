// import socketIOClient from 'socket.io-client';
import {io} from 'socket.io-client';
import {baseURL} from '../../utils/ApiUtils';

export const socket = io(baseURL);
