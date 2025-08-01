/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.
import { Injectable } from "@angular/core";
import API, { graphqlOperation, GraphQLResult } from "@aws-amplify/api-graphql";
import { Observable } from "zen-observable-ts";

export interface SubscriptionResponse<T> {
  value: GraphQLResult<T>;
}

export type __SubscriptionContainer = {
  onCreateUserProfile: OnCreateUserProfileSubscription;
  onUpdateUserProfile: OnUpdateUserProfileSubscription;
  onDeleteUserProfile: OnDeleteUserProfileSubscription;
};

export type CreateUserProfileInput = {
  id?: string | null;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
};

export type ModelUserProfileConditionInput = {
  username?: ModelStringInput | null;
  email?: ModelStringInput | null;
  firstName?: ModelStringInput | null;
  lastName?: ModelStringInput | null;
  birthdate?: ModelStringInput | null;
  profileImage?: ModelStringInput | null;
  and?: Array<ModelUserProfileConditionInput | null> | null;
  or?: Array<ModelUserProfileConditionInput | null> | null;
  not?: ModelUserProfileConditionInput | null;
  createdAt?: ModelStringInput | null;
  updatedAt?: ModelStringInput | null;
};

export type ModelStringInput = {
  ne?: string | null;
  eq?: string | null;
  le?: string | null;
  lt?: string | null;
  ge?: string | null;
  gt?: string | null;
  contains?: string | null;
  notContains?: string | null;
  between?: Array<string | null> | null;
  beginsWith?: string | null;
  attributeExists?: boolean | null;
  attributeType?: ModelAttributeTypes | null;
  size?: ModelSizeInput | null;
};

export enum ModelAttributeTypes {
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
  _null = "_null"
}

export type ModelSizeInput = {
  ne?: number | null;
  eq?: number | null;
  le?: number | null;
  lt?: number | null;
  ge?: number | null;
  gt?: number | null;
  between?: Array<number | null> | null;
};

export type UserProfile = {
  __typename: "UserProfile";
  id: string;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type UpdateUserProfileInput = {
  id: string;
  username?: string | null;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
};

export type DeleteUserProfileInput = {
  id: string;
};

export type ModelUserProfileFilterInput = {
  id?: ModelIDInput | null;
  username?: ModelStringInput | null;
  email?: ModelStringInput | null;
  firstName?: ModelStringInput | null;
  lastName?: ModelStringInput | null;
  birthdate?: ModelStringInput | null;
  profileImage?: ModelStringInput | null;
  createdAt?: ModelStringInput | null;
  updatedAt?: ModelStringInput | null;
  and?: Array<ModelUserProfileFilterInput | null> | null;
  or?: Array<ModelUserProfileFilterInput | null> | null;
  not?: ModelUserProfileFilterInput | null;
};

export type ModelIDInput = {
  ne?: string | null;
  eq?: string | null;
  le?: string | null;
  lt?: string | null;
  ge?: string | null;
  gt?: string | null;
  contains?: string | null;
  notContains?: string | null;
  between?: Array<string | null> | null;
  beginsWith?: string | null;
  attributeExists?: boolean | null;
  attributeType?: ModelAttributeTypes | null;
  size?: ModelSizeInput | null;
};

export type ModelUserProfileConnection = {
  __typename: "ModelUserProfileConnection";
  items: Array<UserProfile | null>;
  nextToken?: string | null;
};

export type ModelSubscriptionUserProfileFilterInput = {
  id?: ModelSubscriptionIDInput | null;
  username?: ModelSubscriptionStringInput | null;
  email?: ModelSubscriptionStringInput | null;
  firstName?: ModelSubscriptionStringInput | null;
  lastName?: ModelSubscriptionStringInput | null;
  birthdate?: ModelSubscriptionStringInput | null;
  profileImage?: ModelSubscriptionStringInput | null;
  createdAt?: ModelSubscriptionStringInput | null;
  updatedAt?: ModelSubscriptionStringInput | null;
  and?: Array<ModelSubscriptionUserProfileFilterInput | null> | null;
  or?: Array<ModelSubscriptionUserProfileFilterInput | null> | null;
};

export type ModelSubscriptionIDInput = {
  ne?: string | null;
  eq?: string | null;
  le?: string | null;
  lt?: string | null;
  ge?: string | null;
  gt?: string | null;
  contains?: string | null;
  notContains?: string | null;
  between?: Array<string | null> | null;
  beginsWith?: string | null;
  in?: Array<string | null> | null;
  notIn?: Array<string | null> | null;
};

export type ModelSubscriptionStringInput = {
  ne?: string | null;
  eq?: string | null;
  le?: string | null;
  lt?: string | null;
  ge?: string | null;
  gt?: string | null;
  contains?: string | null;
  notContains?: string | null;
  between?: Array<string | null> | null;
  beginsWith?: string | null;
  in?: Array<string | null> | null;
  notIn?: Array<string | null> | null;
};

export type CreateUserProfileMutation = {
  __typename: "UserProfile";
  id: string;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type UpdateUserProfileMutation = {
  __typename: "UserProfile";
  id: string;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type DeleteUserProfileMutation = {
  __typename: "UserProfile";
  id: string;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type GetUserProfileQuery = {
  __typename: "UserProfile";
  id: string;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ListUserProfilesQuery = {
  __typename: "ModelUserProfileConnection";
  items: Array<{
    __typename: "UserProfile";
    id: string;
    username: string;
    email: string;
    firstName?: string | null;
    lastName?: string | null;
    birthdate?: string | null;
    profileImage?: string | null;
    createdAt: string;
    updatedAt: string;
  } | null>;
  nextToken?: string | null;
};

export type OnCreateUserProfileSubscription = {
  __typename: "UserProfile";
  id: string;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type OnUpdateUserProfileSubscription = {
  __typename: "UserProfile";
  id: string;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type OnDeleteUserProfileSubscription = {
  __typename: "UserProfile";
  id: string;
  username: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  birthdate?: string | null;
  profileImage?: string | null;
  createdAt: string;
  updatedAt: string;
};

@Injectable({
  providedIn: "root"
})
export class APIService {
  async CreateUserProfile(
    input: CreateUserProfileInput,
    condition?: ModelUserProfileConditionInput
  ): Promise<CreateUserProfileMutation> {
    const statement = `mutation CreateUserProfile($input: CreateUserProfileInput!, $condition: ModelUserProfileConditionInput) {
        createUserProfile(input: $input, condition: $condition) {
          __typename
          id
          username
          email
          firstName
          lastName
          birthdate
          profileImage
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {
      input
    };
    if (condition) {
      gqlAPIServiceArguments.condition = condition;
    }
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <CreateUserProfileMutation>response.data.createUserProfile;
  }
  async UpdateUserProfile(
    input: UpdateUserProfileInput,
    condition?: ModelUserProfileConditionInput
  ): Promise<UpdateUserProfileMutation> {
    const statement = `mutation UpdateUserProfile($input: UpdateUserProfileInput!, $condition: ModelUserProfileConditionInput) {
        updateUserProfile(input: $input, condition: $condition) {
          __typename
          id
          username
          email
          firstName
          lastName
          birthdate
          profileImage
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {
      input
    };
    if (condition) {
      gqlAPIServiceArguments.condition = condition;
    }
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <UpdateUserProfileMutation>response.data.updateUserProfile;
  }
  async DeleteUserProfile(
    input: DeleteUserProfileInput,
    condition?: ModelUserProfileConditionInput
  ): Promise<DeleteUserProfileMutation> {
    const statement = `mutation DeleteUserProfile($input: DeleteUserProfileInput!, $condition: ModelUserProfileConditionInput) {
        deleteUserProfile(input: $input, condition: $condition) {
          __typename
          id
          username
          email
          firstName
          lastName
          birthdate
          profileImage
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {
      input
    };
    if (condition) {
      gqlAPIServiceArguments.condition = condition;
    }
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <DeleteUserProfileMutation>response.data.deleteUserProfile;
  }
  async GetUserProfile(id: string): Promise<GetUserProfileQuery> {
    const statement = `query GetUserProfile($id: ID!) {
        getUserProfile(id: $id) {
          __typename
          id
          username
          email
          firstName
          lastName
          birthdate
          profileImage
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {
      id
    };
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <GetUserProfileQuery>response.data.getUserProfile;
  }
  async ListUserProfiles(
    filter?: ModelUserProfileFilterInput,
    limit?: number,
    nextToken?: string
  ): Promise<ListUserProfilesQuery> {
    const statement = `query ListUserProfiles($filter: ModelUserProfileFilterInput, $limit: Int, $nextToken: String) {
        listUserProfiles(filter: $filter, limit: $limit, nextToken: $nextToken) {
          __typename
          items {
            __typename
            id
            username
            email
            firstName
            lastName
            birthdate
            profileImage
            createdAt
            updatedAt
          }
          nextToken
        }
      }`;
    const gqlAPIServiceArguments: any = {};
    if (filter) {
      gqlAPIServiceArguments.filter = filter;
    }
    if (limit) {
      gqlAPIServiceArguments.limit = limit;
    }
    if (nextToken) {
      gqlAPIServiceArguments.nextToken = nextToken;
    }
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <ListUserProfilesQuery>response.data.listUserProfiles;
  }
  OnCreateUserProfileListener(
    filter?: ModelSubscriptionUserProfileFilterInput
  ): Observable<
    SubscriptionResponse<Pick<__SubscriptionContainer, "onCreateUserProfile">>
  > {
    const statement = `subscription OnCreateUserProfile($filter: ModelSubscriptionUserProfileFilterInput) {
        onCreateUserProfile(filter: $filter) {
          __typename
          id
          username
          email
          firstName
          lastName
          birthdate
          profileImage
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {};
    if (filter) {
      gqlAPIServiceArguments.filter = filter;
    }
    return API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    ) as Observable<
      SubscriptionResponse<Pick<__SubscriptionContainer, "onCreateUserProfile">>
    >;
  }

  OnUpdateUserProfileListener(
    filter?: ModelSubscriptionUserProfileFilterInput
  ): Observable<
    SubscriptionResponse<Pick<__SubscriptionContainer, "onUpdateUserProfile">>
  > {
    const statement = `subscription OnUpdateUserProfile($filter: ModelSubscriptionUserProfileFilterInput) {
        onUpdateUserProfile(filter: $filter) {
          __typename
          id
          username
          email
          firstName
          lastName
          birthdate
          profileImage
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {};
    if (filter) {
      gqlAPIServiceArguments.filter = filter;
    }
    return API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    ) as Observable<
      SubscriptionResponse<Pick<__SubscriptionContainer, "onUpdateUserProfile">>
    >;
  }

  OnDeleteUserProfileListener(
    filter?: ModelSubscriptionUserProfileFilterInput
  ): Observable<
    SubscriptionResponse<Pick<__SubscriptionContainer, "onDeleteUserProfile">>
  > {
    const statement = `subscription OnDeleteUserProfile($filter: ModelSubscriptionUserProfileFilterInput) {
        onDeleteUserProfile(filter: $filter) {
          __typename
          id
          username
          email
          firstName
          lastName
          birthdate
          profileImage
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {};
    if (filter) {
      gqlAPIServiceArguments.filter = filter;
    }
    return API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    ) as Observable<
      SubscriptionResponse<Pick<__SubscriptionContainer, "onDeleteUserProfile">>
    >;
  }
}
