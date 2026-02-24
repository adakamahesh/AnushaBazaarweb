import { baseApiWithAuth } from '@api/baseApi';

export const commonApi = baseApiWithAuth.injectEndpoints({
  endpoints: (builder) => ({
    getCrfBranches: builder.query<any, void>({
      query: () => ({
        url: '/get-crf-branches',
      }),
    }),
  }),
});

export const { useGetCrfBranchesQuery } = commonApi;
