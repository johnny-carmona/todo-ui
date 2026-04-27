import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import apiService from '../shared/services/api.service';
import { useAppDispatch } from '../shared/hooks/store.hook';
import { storeUser } from '../reducers/user.reducer';
import { User, GoogleUserInfo } from '../shared/interfaces/user.interface';

export function GoogleCallback() {
  let [searchParams] = useSearchParams();
  const dispatch = useAppDispatch()
  const navigate = useNavigate();
  let code = searchParams.get('code');
  let error = searchParams.get('error');

  useEffect(() => {
    const callBack = async () => {

      if (!error) {
        try {
          let userInfo = await apiService.post<GoogleUserInfo>('/auth/google/callback', { code });
          const user: User = {
            name: userInfo.given_name,
            lastName: userInfo.family_name,
            email: userInfo.email,
            loggedIn: true
          }
          dispatch(storeUser(user));
          navigate('/home');
        } catch {
          //set ui error state
        }
      }
    }
    callBack();
  }, [])

  return (
    <></>
  )
}