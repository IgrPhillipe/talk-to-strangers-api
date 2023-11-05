import axios from 'axios';

import userRepository from '@repositories/userRepository';
import { UserEntity } from 'src/entities';

class TalkRegisterUserService {
  registerUserAtTalkJs = async (user: UserEntity) => {
    const {
      id,
      firstName,
      lastName,
      email,
      birthday,
      country,
      gender,
    } = user;

    const userTalkData = {
      name: `${firstName} ${lastName}`,
      email: [email],
      role: 'default',
      custom: {
        gender,
        country,
        birthday,
      },
    };

    try {
      await axios.put(`${process.env.TALK_JS_BASE_URL}/users/${id}`, userTalkData, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.TALK_JS_APP_KEY}`,
        },
      });

      await userRepository.update(id, {
        isAtTalk: true,
      });
    } catch (error) {
      console.log(error);
    }
  }
}

export default new TalkRegisterUserService();
