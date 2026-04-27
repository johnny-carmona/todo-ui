import React from 'react';
import apiService from '../shared/services/api.service';

export function Login() {
  async function googleLogIn() {
    const url = await apiService.get<string>('/auth/google');
    // window.open(url, "", "width=600, height=600");
    window.location.replace(url);
  }
  return (
    <div>
      <button onClick={googleLogIn}>Google</button>
    </div>
  )
}