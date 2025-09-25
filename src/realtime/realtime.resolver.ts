import { Resolver, Subscription } from '@nestjs/graphql';
import { PubSubService } from '@app/redis';
import { EVENTS } from '@app/helpers';
import { CommentEvent, RatingEvent, RecipeEvent, ActivityEvent} from './dto/realtime.dto';

@Resolver()
export class RealtimeResolver {
  constructor(private readonly pubsubService: PubSubService) {}

  @Subscription(() => CommentEvent, {
    resolve: (payload) => payload.newComment,
  })
  newComment() {
    return this.pubsubService.getPubSub().asyncIterator(EVENTS.NEW_COMMENT);
  }

  @Subscription(() => RatingEvent, {
    resolve: (payload) => payload.newRating,
  })
  newRating() {
    return this.pubsubService.getPubSub().asyncIterator(EVENTS.NEW_RATING);
  }

  @Subscription(() => RecipeEvent, {
    resolve: (payload) => payload.newRecipe,
  })
  newRecipe() {
    return this.pubsubService.getPubSub().asyncIterator(EVENTS.NEW_RECIPE);
  }

  @Subscription(() => ActivityEvent, {
    resolve: (payload) => payload.activityFeed,
  })
  activityFeed() {
    return this.pubsubService.getPubSub().asyncIterator(EVENTS.ACTIVITY_FEED);
  }
}
