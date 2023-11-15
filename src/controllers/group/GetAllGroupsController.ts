import { NextFunction, Request, Response } from 'express';
import groupRepository from '@repositories/groupRepository';
import userRepository from '@repositories/userRepository';
import { EntityNotFoundException } from 'src/exceptions';
import { countries } from 'src/helpers/countries';

const globalGroup = [
  '#Seekers-GlobalOne',
  '#Seekers-GlobalTwo',
  '#Seekers-GlobalThree',
];
const womenGroup = '#Seekers-Women';

const africaGroups = [
  '#Seekers-AfricaOne',
  '#Seekers-AfricaTwo',
  '#Seekers-AfricaThree',
];

const asiaGroups = [
  '#Seekers-AsiaOne',
  '#Seekers-AsiaTwo',
  '#Seekers-AsiaThree',
];

const europeGroups = [
  '#Seekers-EuropeOne',
  '#Seekers-EuropeTwo',
  '#Seekers-EuropeThree',
];

const northAmericaGroups = [
  '#Seekers-NorthAmericaOne',
  '#Seekers-NorthAmericaTwo',
  '#Seekers-NorthAmericaThree',
];

const oceaniaGroups = [
  '#Seekers-OceaniaOne',
  '#Seekers-OceaniaTwo',
  '#Seekers-OceaniaThree',
];

const southAmericaGroups = [
  '#Seekers-SouthAmericaOne',
  '#Seekers-SouthAmericaTwo',
  '#Seekers-SouthAmericaThree',
];

class GetAllGroupsController {
  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = res.locals.jwtPayload;

      const user = await userRepository.findById(id);

      if (!user)
        throw new EntityNotFoundException({
          field: 'user',
          message: 'User not found',
        });

      const { country } = user;

      const userCountry = countries.find((item) => item.value === country);

      if (!userCountry?.continent) {
        throw new EntityNotFoundException({
          field: 'continent',
          message: 'Continent not found',
        });
      }

      const userGroups = [...globalGroup];

      if (user.id === '48325511-6012-4862-9d98-90d4b822de18') {
        userGroups.push(womenGroup);
        userGroups.push(...africaGroups);
        userGroups.push(...asiaGroups);
        userGroups.push(...europeGroups);
        userGroups.push(...northAmericaGroups);
        userGroups.push(...oceaniaGroups);
        userGroups.push(...southAmericaGroups);
      } else {
        if (user.gender === 'F') {
          userGroups.push(womenGroup);
        }

        switch (userCountry.continent) {
          case 'Africa':
            userGroups.push(...africaGroups);
            break;

          case 'Asia':
            userGroups.push(...asiaGroups);
            break;

          case 'Europe':
            userGroups.push(...europeGroups);
            break;

          case 'North America':
            userGroups.push(...northAmericaGroups);
            break;

          case 'Oceania':
            userGroups.push(...oceaniaGroups);
            break;

          case 'South America':
            userGroups.push(...southAmericaGroups);
            break;

          default:
            break;
        }
      }

      const groups = await groupRepository.findByNames(userGroups);

      res.locals = {
        status: 201,
        data: groups,
      };

      return next();
    } catch (error) {
      console.log(error);
      return next(error);
    }
  }
}

export default new GetAllGroupsController();
