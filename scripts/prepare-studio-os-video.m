// Compile: clang -fobjc-arc -framework Foundation -framework AVFoundation -framework ImageIO -framework CoreGraphics scripts/prepare-studio-os-video.m -o /private/tmp/prepare-studio-os-video
// Inspect: /private/tmp/prepare-studio-os-video inspect source.mov /private/tmp/studio-os-review
// Export: /private/tmp/prepare-studio-os-video export source.mov public/studio-os-demo.mp4
// Mask the top spreadsheet row in the Moon & Moss clip: add `redact-draft` after the output path.
#import <Foundation/Foundation.h>
#import <AVFoundation/AVFoundation.h>
#import <ImageIO/ImageIO.h>
#import <CoreImage/CoreImage.h>

int main(int argc, const char *argv[]) {
  @autoreleasepool {
    if (argc != 4 && argc != 5) { fprintf(stderr, "usage: prepare-studio-os-video inspect|export source destination [redact-draft]\n"); return 2; }
    NSString *mode = [NSString stringWithUTF8String:argv[1]];
    NSURL *sourceURL = [NSURL fileURLWithPath:[NSString stringWithUTF8String:argv[2]]];
    AVURLAsset *asset = [AVURLAsset URLAssetWithURL:sourceURL options:nil];
    NSArray<AVAssetTrack *> *videoTracks = [asset tracksWithMediaType:AVMediaTypeVideo];
    NSArray<AVAssetTrack *> *audioTracks = [asset tracksWithMediaType:AVMediaTypeAudio];
    if (videoTracks.count == 0) { fprintf(stderr, "No video track.\n"); return 1; }
    AVAssetTrack *track = videoTracks.firstObject;
    double seconds = CMTimeGetSeconds(asset.duration);
    printf("duration=%.2f videoTracks=%lu audioTracks=%lu width=%.0f height=%.0f\n", seconds, (unsigned long)videoTracks.count, (unsigned long)audioTracks.count, track.naturalSize.width, track.naturalSize.height);
    if ([mode isEqualToString:@"inspect"]) {
      NSString *prefix = [NSString stringWithUTF8String:argv[3]];
      AVAssetImageGenerator *generator = [AVAssetImageGenerator assetImageGeneratorWithAsset:asset];
      generator.appliesPreferredTrackTransform = YES;
      generator.requestedTimeToleranceBefore = kCMTimeZero;
      generator.requestedTimeToleranceAfter = kCMTimeZero;
      double times[] = {0.5, seconds * 0.25, seconds * 0.5, seconds * 0.75, MAX(0.5, seconds - 0.5)};
      for (int i = 0; i < 5; i++) {
        NSError *error = nil;
        CGImageRef frame = [generator copyCGImageAtTime:CMTimeMakeWithSeconds(times[i], 600) actualTime:NULL error:&error];
        if (!frame) { NSLog(@"frame %d: %@", i, error); continue; }
        NSString *path = [NSString stringWithFormat:@"%@-%d.png", prefix, i];
        CGImageDestinationRef output = CGImageDestinationCreateWithURL((__bridge CFURLRef)[NSURL fileURLWithPath:path], CFSTR("public.png"), 1, NULL);
        CGImageDestinationAddImage(output, frame, NULL);
        CGImageDestinationFinalize(output);
        CFRelease(output);
        CGImageRelease(frame);
        printf("frame=%.2f path=%s\n", times[i], path.UTF8String);
      }
      return 0;
    }
    if ([mode isEqualToString:@"export"]) {
      NSURL *outputURL = [NSURL fileURLWithPath:[NSString stringWithUTF8String:argv[3]]];
      [[NSFileManager defaultManager] removeItemAtURL:outputURL error:nil];
      AVMutableComposition *composition = [AVMutableComposition composition];
      AVMutableCompositionTrack *video = [composition addMutableTrackWithMediaType:AVMediaTypeVideo preferredTrackID:kCMPersistentTrackID_Invalid];
      NSError *insertError = nil;
      if (![video insertTimeRange:CMTimeRangeMake(kCMTimeZero, asset.duration) ofTrack:track atTime:kCMTimeZero error:&insertError]) {
        NSLog(@"insert: %@", insertError); return 1;
      }
      video.preferredTransform = track.preferredTransform;
      AVAssetExportSession *session = [[AVAssetExportSession alloc] initWithAsset:composition presetName:AVAssetExportPreset1280x720];
      session.outputURL = outputURL;
      session.outputFileType = AVFileTypeMPEG4;
      if (argc == 5 && strcmp(argv[4], "redact-draft") == 0) {
        AVVideoComposition *masked = [AVVideoComposition videoCompositionWithAsset:composition applyingCIFiltersWithHandler:^(AVAsynchronousCIImageFilteringRequest *request) {
          CIImage *frame = request.sourceImage;
          if (CMTimeGetSeconds(request.compositionTime) < 10.0) {
            CGRect extent = frame.extent;
            CGRect draftRow = CGRectMake(extent.origin.x, CGRectGetMaxY(extent) - 188, extent.size.width, 38);
            CIImage *cover = [[CIImage imageWithColor:[CIColor colorWithRed:1 green:1 blue:1 alpha:1]] imageByCroppingToRect:draftRow];
            frame = [cover imageByCompositingOverImage:frame];
          }
          [request finishWithImage:frame context:nil];
        }];
        session.videoComposition = masked;
      }
      dispatch_semaphore_t done = dispatch_semaphore_create(0);
      [session exportAsynchronouslyWithCompletionHandler:^{ dispatch_semaphore_signal(done); }];
      dispatch_semaphore_wait(done, DISPATCH_TIME_FOREVER);
      if (session.status != AVAssetExportSessionStatusCompleted) { NSLog(@"export: %@", session.error); return 1; }
      AVURLAsset *result = [AVURLAsset URLAssetWithURL:outputURL options:nil];
      printf("exported=%s audioTracks=%lu\n", outputURL.path.UTF8String, (unsigned long)[result tracksWithMediaType:AVMediaTypeAudio].count);
      return 0;
    }
    fprintf(stderr, "Unknown mode.\n");
    return 2;
  }
}
