var gulp = require('gulp');
var concat = require('gulp-concat');
var uglify = require('gulp-uglify');
// var uglifycss = require('gulp-uglifycss');
var compass = require('gulp-compass');
var jade = require('gulp-jade');
// var data = require('gulp-data');
var webserver = require('gulp-webserver');
var clean = require('gulp-clean');
// var imagemin = require('gulp-imagemin');
// var browserSync = require('browser-sync');
// var rename = require("gulp-rename");

gulp.task('hello', function(){
	console.log('Hello Gulp.js FUCKYOU');
});


gulp.task('clean-images', function(){
  return gulp.src('build/assets/images/*', {read: false})
    .pipe(clean());
});

gulp.task('images', ['clean-images'], function(){
  return gulp.src('src/assets/images/**')
   .pipe(gulp.dest('build/assets/images/'));
});



gulp.task('clean-css', function(){
  return gulp.src('build/assets/styles/*', {read: false})
    .pipe(clean());
});

gulp.task('css', ['clean-css'], function(){
  return gulp.src('src/assets/styles/*.scss')
    .pipe(compass({
      css: 'src/assets/styles/',
      sass: 'src/assets/styles/',
      image: 'src/assets/images/',
      sourcemap: false,
      style: 'compact', // nested, expanded, compact, compressed
      comments: false
    }))
    .pipe(gulp.dest('build/assets/styles/'))
});

gulp.task('clean-js', function(){
  return gulp.src('build/assets/scripts/*', {read: false})
    .pipe(clean());
});

gulp.task('concat-js', function() {
  return gulp.src(['src/assets/scripts/lib/jquery-3.0.0.min.js', 'src/assets/scripts/lib/ScrollMagic.min.js', 'src/assets/scripts/lib/pixi.min.js', 'src/assets/scripts/lib/TweenMax.min.js', 'src/assets/scripts/lib/three.min.js', 'src/assets/scripts/lib/imagesloaded.pkgd.min.js'])
    .pipe(concat('lib.js'))
    .pipe(uglify())
    .pipe(gulp.dest('build/assets/scripts/'));
});


gulp.task('js', ['clean-js', 'concat-js'], function() {
  return gulp.src('src/assets/scripts/*')
    .pipe(uglify())
    .pipe(gulp.dest('build/assets/scripts/'));
});


gulp.task('clean-html', function(){
  return gulp.src('build/*.html', {read: false})
    .pipe(clean());
});

gulp.task('html', ['clean-html'], function() {
  gulp.src('src/*.jade')
    .pipe(jade({
    	pretty: true
    }))
    .pipe(gulp.dest('build/'))
})


gulp.task('watch', function () {
  gulp.watch('src/assets/styles/*.scss', ['css']);
  gulp.watch('src/assets/scripts/*', ['js']);
  gulp.watch('src/assets/images/**', ['images']);
  gulp.watch('src/*', ['html']);
});



gulp.task('webserver', function() {
  gulp.src('build/')
    .pipe(webserver({
      port:4321,
      livereload: true,
      directoryListing: false,
      open: true,
      fallback: '/index.html'
    }));
});



gulp.task('render', ['html', 'css', 'js', 'images']);


gulp.task('default', ['html', 'css', 'js', 'images', 'webserver', 'watch']);

