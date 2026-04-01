import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { LoginResponse } from '@utils/dto/module/user.type';
import { decryptText } from '@utils/utils';

let parsedAuth: LoginResponse = {
	User: null,
	Token: null,
	ExpiresAt: null,
};

try {
	const encryptedAuth = localStorage.getItem('__auth_session');
	if (encryptedAuth) {
		const decryptedAuth = decryptText(encryptedAuth);
		const parsed = typeof decryptedAuth === 'object' ? decryptedAuth : JSON.parse(decryptedAuth);

		parsedAuth = {
			User: parsed?.User || null,
			Token: parsed?.Token || null,
			ExpiresAt: parsed?.ExpiresAt || null,
		};
	}
} catch (err) {
	console.warn('Failed to parse auth session from localStorage:', err);
}

const initialState: LoginResponse = parsedAuth;

const authUserSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		setAuthUser: (state, action: PayloadAction<Partial<LoginResponse>>) => {
			return { ...state, ...action.payload };
		},
		deleteAuthUser: () => ({
			User: null,
			Token: null,
			ExpiresAt: null,
		}),
	},
});

export const { setAuthUser, deleteAuthUser } = authUserSlice.actions;
export default authUserSlice.reducer;
