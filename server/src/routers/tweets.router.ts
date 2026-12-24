import { Router } from "express";
import {
  autoPostTweetController,
  createTweetController,
  deleteTweetController,
  getAllTweetController,
  getTweetChildrenController,
  getTweetController,
  totalArchivedTweetController,
  unretweetController,
} from "~/controllers/tweets.controller";
import { filterMiddleware } from "~/middlewares/common.midlewares";
import {
  tweetsValidator,
  tweetValidator,
} from "~/middlewares/likes.middlewares";
import { isAdminValidator } from "~/middlewares/role.midlewares";
import { createTweetValidator } from "~/middlewares/tweets.middlewares";
import {
  accessTokenValidator,
  optionalAccessTokenValidator,
} from "~/middlewares/users.middlewares";
import { wrapAsync } from "~/utils/handles";

const tweetsRouter = Router();
/*
 * Description, create a new tweet
 * Path: /tweets/create-tweet
 * Method: POST
 * Header: {Authorization: Bearer <access_token>}
 * Body: {content: string, type: string, parent_id: string (tweet_id gốc), quoted_tweet_id: string}
 * Response: {message: string, result: {user: User}}
 */
tweetsRouter.post(
  "/create-tweet",
  accessTokenValidator,
  createTweetValidator,
  wrapAsync(createTweetController),
);

/*
 * Description, create a new tweet
 * Path: /tweets/create-tweet
 * Method: POST
 * Header: {Authorization: Bearer <access_token>}
 * Body: {content: string, type: string, parent_id: string (tweet_id gốc), quoted_tweet_id: string}
 * Response: {message: string, result: {user: User}}
 */
tweetsRouter.post(
  "/auto-post",
  accessTokenValidator,
  isAdminValidator,
  wrapAsync(autoPostTweetController),
);

/*
 * Description, create a new tweet
 * Path: /tweets/create-tweet
 * Method: POST
 * Header: {Authorization: Bearer <access_token>}
 * Body: {content: string, type: string, parent_id: string (tweet_id gốc), quoted_tweet_id: string}
 * Response: {message: string, result: {user: User}}
 */
tweetsRouter.delete(
  "/delete-tweet/:tweet_id",
  accessTokenValidator,
  tweetValidator,
  wrapAsync(deleteTweetController),
);

/*
 * Description: Unretweet a tweet
 * Path: /tweets/unretweet/:tweet_id
 * Method: DELETE
 * Header: {Authorization: Bearer <access_token>}
 */
tweetsRouter.delete(
  "/unretweet/:tweet_id",
  accessTokenValidator,
  tweetValidator,
  wrapAsync(unretweetController),
);

/*
 * Description: Total archived tweet
 * Path: /tweets/total-archived-tweet/:tweet_id
 * Method: PATCH
 * Header: {Authorization: Bearer <access_token>}
 */
tweetsRouter.patch(
  "/total-archived-tweet/:tweet_id",
  accessTokenValidator,
  tweetValidator,
  wrapAsync(totalArchivedTweetController),
);

/*
 * Description, get all tweets
 * Path: /tweets/:tweet_id
 * Method: GET
 * Header: {Authorization: Bearer <access_token>}
 * Response: {message: string, result: {tweet: Tweet}}
 */
tweetsRouter.get(
  "/:tweet_id",
  optionalAccessTokenValidator,
  tweetValidator,
  wrapAsync(getTweetController),
);

/*
 * Description, get all tweets
 * Path: /tweets
 * Method: GET
 * Header: {Authorization: Bearer <access_token>}
 * Query: {limit: number, page: number}
 * Response: {message: string, result: {tweets: Tweet[]}}
 */
tweetsRouter.get(
  "",
  optionalAccessTokenValidator,
  tweetsValidator,
  wrapAsync(getAllTweetController),
);

/*
 * Description, get all tweets
 * Path: /tweets
 * Method: GET
 * Header: {Authorization: Bearer <access_token>}
 * Query: {limit: number, page: number}
 * Response: {message: string, result: {tweets: Tweet[]}}
 */
tweetsRouter.get(
  "/:tweet_id/children",
  optionalAccessTokenValidator,
  tweetValidator,
  wrapAsync(getTweetChildrenController),
);

export default tweetsRouter;
