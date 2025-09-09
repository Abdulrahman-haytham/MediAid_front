import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import Cookies from 'universal-cookie';

const cookies = new Cookies();

export const api = createApi({
    reducerPath: 'Api',
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API,
        prepareHeaders: (headers) => {
            const token = cookies.get('token');
            if (token) {
              headers.set('Authorization', `Bearer ${token}`);
            }
            headers.set('Content-Type', 'application/json');
            return headers;
          },
    }),
    tagTypes: ['data'],
    endpoints: (builder) => ({
      getData: builder.query({
          query: (url) => `${url}`,
          providesTags: ['data'],
      }),
      getById: builder.query({
          query: (id) => `${id}`,
          providesTags: ['data'],
      }),
     getSearchByName: builder.query({
        query: (name) => ({
            url: `products/suggestions`,
            method: 'GET',
            params: { query: name },
        }),
        providesTags: ['data'],
        }),
        getSearchByLocation: builder.query({
        query: (name) => ({
            url: `products/search/${name}`,
            method: 'GET',
            // params: { productName: name },
        }),
        providesTags: ['data'],
        }),

      getSearch: builder.query({
          query: (url) => `${url}`,
          providesTags: ['data'],
      }),
      getFromFav: builder.query({
          query: () => `products/favorites/get`,
          providesTags: ['data'],
      }),
      addToFav: builder.mutation({
          query: (id) => ({
              url: `products/favorites/${id}`,
              method: 'POST',
          }),
          invalidatesTags: ['data'],
      }),
      toggleFavourite: builder.mutation({
        query: (id) => ({
            url: `products/toggleFavorite/${id}`,
            method: 'POST',
        }),
        invalidatesTags: ['data'],
    }),
    addData: builder.mutation({
        query: ({ url, body }) => ({
          url: url,       // هنا url هي string عادية، وليست دالة
          method: 'POST',
          body: body,
        }),
        invalidatesTags: ['data'],
      }),
      addToCart: builder.mutation({
          query: (userData) => ({
              url: 'cart/add',
              method: 'POST',
              body: userData,
          }),
          invalidatesTags: ['data'],
      }),
      getFromCart: builder.query({
        query: () => ({
            url: 'cart/',
            method: 'GET',
        }),
        providesTags: ['cart'],
    }),
    removeFromCart: builder.mutation({
        query: (id) => ({
            url: `cart/remove/${id}`,
            method: 'DELETE',
        }),
        invalidatesTags: ['cart'],
    }),
         
      updateData: builder.mutation({
        query: ({ url, body }) => ({
          url: `${url}`,
          method: 'PUT',
          body: body,
        }),
        invalidatesTags: (result, error, { url }) => {
          if (url.includes('cart')) return ['cart'];
          return ['data'];
        },
      }),
      
      createMyParmacy: builder.mutation({
          query: (userData) => ({
              url: `pharmacies/`,
              method: 'POST',
              body: userData,
          }),
          invalidatesTags: ['data'],
      }),
      updateMyParmacy: builder.mutation({
        query: (userData) => ({
            url: `pharmacies/updatePharmacy`,
            method: 'PUT',
            body: userData,
        }),
        invalidatesTags: ['data'],
    }),
    createKafuPost: builder.mutation({
        query: (userData) => ({
            url: `kafu-posts`,
            method: 'POST',
            body: userData,
        }),
        invalidatesTags: ['data'],
    }),
    getPostByArea: builder.query({
        query: (areaName) => ({
            url: `kafu-posts/by-area`,
            method: 'GET',
            params: { areaName },
        }),
        providesTags: ['data'],
        }),
    //  agreeKafuPost:builder.mutation({
    //     query: (userData) => ({
    //         url:postId => `kafu-posts/help/${postId}`,
    //         method: 'PUT',
    //         body:userData,
    //     }),
    //     providesTags: ['data'],
    //     }),
    // completeKafuPost:builder.mutation({
    //     query: (userData) => ({
    //         url:postId => `kafu-posts/complete/${postId}`,
    //         method: 'PUT',
    //         body:userData,
    //     }),
    //     providesTags: ['data'],
    //     }),
  }),
  
});

export const { useGetDataQuery ,
  useGetByIdQuery,
  useGetSearchByNameQuery,
  useGetSearchByLocationQuery,
  useAddToFavMutation,
  useGetFromFavQuery,
  useAddDataMutation,
  useGetSearchQuery,
  useAddToCartMutation,
  useGetFromCartQuery,
  useRemoveFromCartMutation,
  useToggleFavouriteMutation,
  useCreateMyParmacyMutation,
  useUpdateDataMutation,
  useCreateKafuPostMutation,
  useUpdateMyParmacyMutation,
  useAgreeKafuPostMutation,
  useCompleteKafuPostMutation,
  useGetPostByAreaQuery,

} = api;